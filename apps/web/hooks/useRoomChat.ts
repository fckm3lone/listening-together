// apps/web/hooks/useRoomChat.ts
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useSubscription } from "@apollo/client/react";

import {
  ChatMessagesDocument,
  MessageAddedDocument,
  SendMessageDocument,
  type ChatMessagesQuery,
  type ChatMessagesQueryVariables,
  type MessageAddedSubscription,
  type SendMessageMutation,
  type SendMessageMutationVariables,
} from "@/graphql/generated";

import { useChatStore } from "@/stores/chat.store";
import { useProfileStore } from "@/stores/profile.store";

/**
 * Room chat hook.
 * - Loads initial history via query
 * - Appends realtime messages via subscription
 * - Provides onSend(text, tempId) to confirm/failed optimistic message in the store
 */
export function useRoomChat(code: string) {
  const guestId = useProfileStore((s) => s.guestId);

  const upsertMessage = useChatStore((s) => s.upsertMessage);
  const markMessageSent = useChatStore((s) => s.markMessageSent);
  const markMessageFailed = useChatStore((s) => s.markMessageFailed);
  const clear = useChatStore((s) => s.clear);
  const messages = useChatStore((s) => s.messages);

  const prependMessages = useChatStore((s) => s.prependMessages);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Keep track of which room the store is currently representing.
  // If user switches rooms, wipe local chat state.
  const roomCodeRef = useRef<string | null>(null);
  useEffect(() => {
    if (!code) return;
    if (roomCodeRef.current === code) return;
    roomCodeRef.current = code;
    clear();
  }, [code, clear]);

  const variables = useMemo<ChatMessagesQueryVariables>(
    () => ({ input: { code, limit: 90 } }),
    [code],
  );

  // Initial history
  const q = useQuery<ChatMessagesQuery, ChatMessagesQueryVariables>(
    ChatMessagesDocument,
    {
      variables,
      skip: !code,
      fetchPolicy: "network-only",
    },
  );

  // Push history into store (dedup happens in upsertMessage)
  useEffect(() => {
    const list = q.data?.chatMessages ?? [];
    if (!list.length) return;
    if (list.length) {
      console.log("[chat query first item]", list[0].id, list[0].createdAt);
    }

    for (const m of list) {
      upsertMessage({
        id: m.id,
        guestId: m.guestId,
        message: m.text,
        type: m.type as any,
        meta: m.meta ?? undefined,
        timestamp: new Date(m.createdAt as any).getTime(),
        status: "sent",
        createdAt: String(m.createdAt),
      });
    }
  }, [q.data?.chatMessages, upsertMessage]);

  // Realtime
  useSubscription<MessageAddedSubscription>(MessageAddedDocument, {
    variables: { code },
    skip: !code,
    onData: ({ data }) => {
      const m = data.data?.messageAdded;
      console.log("SUB messageAdded", m?.id, m?.text, m?.createdAt);

      if (!m) return;

      upsertMessage({
        id: m.id,
        guestId: m.guestId,
        message: m.text,
        type: m.type as any,
        meta: m.meta ?? undefined,
        timestamp: new Date(m.createdAt as any).getTime(),
        status: "sent",
        createdAt: String(m.createdAt),
      });

      console.log("store len", useChatStore.getState().messages.length);
    },
  });

  const [sendMutation, sendState] = useMutation<
    SendMessageMutation,
    SendMessageMutationVariables
  >(SendMessageDocument);

  /**
   * Confirm or fail an optimistic message that was already inserted into the store.
   * Chat component should call sendMessageLocal() first to create tempId,
   * then call this function with the same tempId.
   */
  async function onSend(text: string, tempId: string) {
    if (!code) return;
    if (!guestId) {
      markMessageFailed(tempId);
      return;
    }

    try {
      const res = await sendMutation({
        variables: {
          input: {
            code,
            guestId,
            text,
          },
        },
      });

      const m = res.data?.sendMessage;
      if (!m) throw new Error("sendMessage returned null");

      markMessageSent(tempId, {
        id: m.id,
        guestId: m.guestId,
        message: m.text,
        type: m.type as any,
        meta: m.meta ?? undefined,
        timestamp: new Date(m.createdAt as any).getTime(),
        status: "sent",
        createdAt: String(m.createdAt),
      });
    } catch (e) {
      markMessageFailed(tempId);
      throw e;
    }
  }

  const oldestCursor = messages.length
    ? new Date(messages[0].timestamp).toISOString()
    : null;

  const loadOlder = useCallback(async () => {
    if (!code) return;
    if (!hasMore) return;
    if (loadingOlder) return;
    if (!oldestCursor) return;

    setLoadingOlder(true);
    try {
      const res = await q.fetchMore({
        variables: {
          input: { code, limit: 30, before: oldestCursor },
        },
      });

      const list = res.data?.chatMessages ?? [];

      // если сервер вернул пусто — истории больше нет
      if (list.length === 0) setHasMore(false);

      // маппим под твой store-формат (ВАЖНО: в порядке старые→новые)
      const mapped = list.map((m) => ({
        id: m.id,
        guestId: m.guestId,
        message: m.text,
        type: m.type as any,
        meta: m.meta ?? undefined,
        timestamp: new Date(m.createdAt as any).getTime(),
        status: "sent" as const,
        createdAt: String(m.createdAt),
      }));

      prependMessages(mapped);
    } finally {
      setLoadingOlder(false);
    }
  }, [code, hasMore, loadingOlder, oldestCursor, q, prependMessages]);

  return {
    query: q,
    messages,
    onSend,
    loadOlder,
    loadingOlder,
    hasMore,
    sendState,
    oldestCursor,
  };
}
