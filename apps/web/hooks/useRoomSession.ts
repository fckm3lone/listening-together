// src/room/session/useRoomSession.ts
"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  useApolloClient,
  useMutation,
  useQuery,
  useSubscription,
} from "@apollo/client/react";

import {
  JoinRoomDocument,
  RoomStateDocument,
  RoomUpdatedDocument,
  QueueUpdatedDocument,
  PlaybackUpdatedDocument,
  PresenceUpdatedDocument,
  RoomDeletedDocument,
  type RoomStateQuery,
  type RoomStateQueryVariables,
} from "@/graphql/generated";

import { useRoomSessionStore } from "@/stores/roomSession.store";

import { useProfileStore } from "@/stores/profile.store";
import {
  extractJoinErrorCode,
  extractJoinErrorMessage,
} from "@/lib/room-session/room-errors";
import { updateRoomStateCache } from "@/lib/room-session/room-cache";

export function useRoomSession(code?: string) {
  const client = useApolloClient();

  const leaveRoom = useRoomSessionStore((s) => s.leaveRoom);
  const setError = useRoomSessionStore((s) => s.setError);
  const clearError = useRoomSessionStore((s) => s.clearError);

  const ensureGuestId = useProfileStore((s) => s.ensureGuestId);
  const guestId = useProfileStore((s) => s.guestId);
  const nickname = useProfileStore((s) => s.nickname);
  const avatar = useProfileStore((s) => s.avatar);
  const title = useProfileStore((s) => s.title);

  const variables = useMemo<RoomStateQueryVariables>(
    () => ({ code: code ?? "" }),
    [code],
  );

  const codeVar = code ?? "";

  const q = useQuery(RoomStateDocument, {
    variables,
    skip: !code,
    fetchPolicy: "cache-and-network",
  });

  const [joinRoom, joinState] = useMutation(JoinRoomDocument);

  const joinedCodeRef = useRef<string | null>(null);

  useEffect(() => {
    if (!code) return;

    // run once per room code
    if (joinedCodeRef.current === code) return;
    joinedCodeRef.current = code;

    clearError();
    ensureGuestId();
    localStorage.setItem("roomCode", code);

    joinRoom({
      variables: {
        input: { code, guestId, nickname, avatar, title },
      },
    }).catch((e) => {
      setError({
        code: extractJoinErrorCode(e),
        message: extractJoinErrorMessage(e),
      });
      leaveRoom();
    });
  }, [
    code,
    joinRoom,
    guestId,
    nickname,
    avatar,
    title,
    ensureGuestId,
    clearError,
    setError,
    leaveRoom,
  ]);

  // ---- subscriptions -> patch ROOM_STATE cache ----

  // Helper to merge members by guestId, preserving order and references
  function mergeMembers(prevMembers: any[] = [], patchMembers: any[] = []) {
    const byId = new Map<string, any>(prevMembers.map((m) => [m.guestId, m]));

    // Apply patch members (replace/merge by guestId)
    for (const m of patchMembers) {
      const prev = byId.get(m.guestId);
      // create a fresh object so React/Apollo see a new reference
      byId.set(m.guestId, prev ? { ...prev, ...m } : { ...m });
    }

    // Preserve order from patch if provided, then keep any remaining previous members
    const patchOrder = patchMembers.map((m) => m.guestId);
    const rest = Array.from(byId.keys()).filter((id) => !patchOrder.includes(id));
    const ids = [...patchOrder, ...rest];

    return ids.map((id) => byId.get(id)).filter(Boolean);
  }

  useSubscription(PlaybackUpdatedDocument, {
    variables: { code: codeVar },
    skip: !code,
    onData: ({ data }) => {
      const state = data.data?.playbackUpdated;
      if (!state) return;

      updateRoomStateCache(client, variables, (prev) => ({
        ...prev,
        roomState: { ...prev.roomState, playback: state },
      }));
    },
  });

  useSubscription(PresenceUpdatedDocument, {
    variables: { code: codeVar },
    skip: !code,
    onData: ({ data }) => {
      const p = data.data?.presenceUpdated;
      if (!p) return;

      updateRoomStateCache(client, variables, (prev) => ({
        ...prev,
        roomState: {
          ...prev.roomState,
          presence: {
            ...prev.roomState.presence,
            onlineGuestIds: p.onlineGuestIds,
          },
        },
      }));
    },
  });

  useSubscription(RoomUpdatedDocument, {
    variables: { code: codeVar },
    skip: !code,
    onData: ({ data }) => {
      const patch = data.data?.roomUpdated;

      if (!patch) return;

      updateRoomStateCache(client, variables, (prev) => {
        const prevRoom = prev.roomState.room;
        if (!prevRoom) {
          // Ensure members array is a fresh reference if present
          const nextRoom: any =
            patch.members != null
              ? { ...patch, members: [...patch.members] }
              : { ...patch };
          return {
            ...prev,
            roomState: {
              ...prev.roomState,
              room: nextRoom,
            },
          };
        }

        // If patch includes members, merge them (even if empty array) to force reference update
        const nextMembers =
          patch.members != null
            ? mergeMembers(prevRoom.members ?? [], patch.members)
            : prevRoom.members;

        const nextRoom: any = {
          ...prevRoom,
          ...patch,
          members: nextMembers,
        };

        return {
          ...prev,
          roomState: {
            ...prev.roomState,
            room: nextRoom,
          },
        };
      });
    },
  });

  useSubscription(QueueUpdatedDocument, {
    variables: { code: codeVar },
    skip: !code,
    onData: ({ data }) => {
      const payload = data.data?.queueUpdated;
      if (!payload) return;

      // подстрой под твою схему: payload может быть Room или объект с queue
      // ниже максимально безопасно:
      const nextQueue =
        // @ts-expect-error — зависит от твоего schema, поправишь на точное поле
        payload.queue ?? payload.room?.queue ?? payload.queueUpdated?.queue;

      if (!nextQueue) return;

      updateRoomStateCache(client, variables, (prev) => ({
        ...prev,
        roomState: {
          ...prev.roomState,
          room: prev.roomState.room
            ? { ...prev.roomState.room, queue: nextQueue }
            : prev.roomState.room,
        },
      }));
    },
  });

  useSubscription(RoomDeletedDocument, {
    variables: { code: codeVar },
    skip: !code,
    onData: ({ data }) => {
      const ev = data.data?.roomDeleted;
      if (!ev) return;

      setError({ code: "UNKNOWN", message: "Room was deleted" });
      leaveRoom();
    },
  });

  // derived helpers
  const roomState = q.data?.roomState;
  const room = roomState?.room ?? null;

  const membersByGuestId = useMemo(() => {
    const members = room?.members ?? [];
    return Object.fromEntries(members.map((m) => [m.guestId, m]));
  }, [room?.members, room?.members?.length]);

  return {
    query: q,
    joinState,
    roomState,
    room,
    membersByGuestId,
  };
}
