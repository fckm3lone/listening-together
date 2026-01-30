"use client";

import { useEffect, useMemo, useRef } from "react";
import { useMutation, useApolloClient } from "@apollo/client/react";
import { gql } from "@apollo/client";

import { updateRoomStateCache } from "@/lib/room-session/room-cache";
import {
  PlayDocument,
  PauseDocument,
  SeekDocument,
  SetCurrentTrackDocument,
  PlaybackHeartbeatDocument,
  type PlaybackState,
  ReportTrackEndedDocument,
} from "@/graphql/generated";
import { useProfileStore } from "@/stores/profile.store";

export function useRoomPlaybackController(
  code: string,
  playback: PlaybackState | null | undefined,
  membersByGuestId: Record<string, any>,
) {
  const guestId = useProfileStore((s) => s.guestId);
  const client = useApolloClient();

  const isHost = useMemo(() => {
    if (!guestId) return false;
    return membersByGuestId?.[guestId]?.role === "host";
  }, [guestId, membersByGuestId]);

  const [setCurrentTrackMut] = useMutation(SetCurrentTrackDocument);
  const [playMut] = useMutation(PlayDocument);
  const [pauseMut] = useMutation(PauseDocument);
  const [seekMut] = useMutation(SeekDocument);
  const [heartbeatMut] = useMutation(PlaybackHeartbeatDocument);

  const [reportTrackEndedMut] = useMutation(ReportTrackEndedDocument);

  const disabled = !code || !guestId;

  const setTrack = async (trackId: string, positionMs = 0) => {
    if (disabled) return;
    await setCurrentTrackMut({
      variables: { input: { code, guestId, trackId, positionMs } },
    });
  };

  const play = async (positionMs?: number) => {
    if (disabled) return;
    await playMut({ variables: { input: { code, guestId, positionMs } } });
  };

  const pause = async (positionMs?: number) => {
    if (disabled) return;
    await pauseMut({ variables: { input: { code, guestId, positionMs } } });
  };

  const seek = async (positionMs: number) => {
    if (disabled) return;
    await seekMut({ variables: { input: { code, guestId, positionMs } } });
  };

  const playbackHeartbeat = async (positionMs: number) => {
    if (disabled) return;
    await heartbeatMut({
      variables: {
        input: { code, guestId, positionMs },
      },
    });
  };

  const reportTrackEnded = async (trackId: string) => {
    if (disabled) return;
    const res = await reportTrackEndedMut({
      variables: {
        input: { code, guestId, trackId },
      },
    });
    const payload = res.data?.reportTrackEnded;
    if (!payload) return;
    updateRoomStateCache(client, { code }, (prev) => {
      const prevRoom = prev.roomState.room;
      const nextRoom = payload.room
        ? ({
            ...prevRoom,
            ...payload.room,
            maxMembers:
              payload.room.maxMembers ?? prevRoom?.maxMembers ?? 0,
          } as typeof prevRoom)
        : prevRoom;

      return {
        ...prev,
        roomState: {
          ...prev.roomState,
          playback: payload.playback ?? prev.roomState.playback,
          room: nextRoom,
        },
      };
    });
  };

  // heartbeat is handled by YoutubePlayer based on the actual iframe state

  return {
    playback,
    isHost,
    setTrack,
    play,
    pause,
    seek,
    playbackHeartbeat,
    reportTrackEnded,
  };
}
