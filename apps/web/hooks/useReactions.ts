"use client";

import { useApolloClient } from "@apollo/client/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useSubscription } from "@apollo/client/react";

import {
  MomentsDocument,
  ReactionAddedDocument,
  SendReactionDocument,
  type Moment,
  type ReactionEvent,
  type MomentsQuery,
  type MomentsQueryVariables,
} from "@/graphql/generated";

import { useProfileStore } from "@/stores/profile.store";

type UseReactionsOpts = {
  limitBuckets?: number; // сколько бакетов (моментов) возвращать
  keepRecentEvents?: number; // сколько эвентов держать для анимаций
  bucketSizeMs?: number; // должен совпадать с сервером (если bucketMs не приходит)
  onBurst?: (emoji: string, originX?: number) => void; // триггерит флоатинг-эмоджи анимацию
};

export function useReactions(
  code?: string,
  trackId?: string | null,
  opts?: UseReactionsOpts,
) {
  const client = useApolloClient();
  const guestId = useProfileStore((s) => s.guestId);

  const limitBuckets = opts?.limitBuckets ?? 80;
  const keepRecentEvents = opts?.keepRecentEvents ?? 50;
  const bucketSizeMs = opts?.bucketSizeMs ?? 5000;
  const onBurst = opts?.onBurst;

  const enabled = !!code && !!trackId;

  // 1) Moments query выполняется СРАЗУ при загрузке (как только есть code+trackId)
  //    Это и есть первичная загрузка моментов.
  const momentsVars = useMemo<MomentsQueryVariables | undefined>(() => {
    if (!enabled) return undefined;
    return { code: code!, trackId: trackId!, limitBuckets };
  }, [enabled, code, trackId, limitBuckets]);

  const momentsQ = useQuery(MomentsDocument, {
    variables: momentsVars!,
    skip: !enabled,
    fetchPolicy: "cache-and-network",
    notifyOnNetworkStatusChange: true,
  });

  // 2) Send reaction mutation
  const [sendReactionMut, sendState] = useMutation(SendReactionDocument);

  // 3) recentEvents для pop-up анимаций
  const [recentEvents, setRecentEvents] = useState<ReactionEvent[]>([]);
  const lastEventIdRef = useRef<string | null>(null);
  const lastLocalSigRef = useRef<{
    emoji: string;
    guestId: string;
    trackId: string;
    bucketMs: number;
    trackPosMs: number;
    at: number;
  } | null>(null);

  useEffect(() => {
    setRecentEvents([]);
    lastEventIdRef.current = null;
    lastLocalSigRef.current = null;
  }, [code, trackId]);

  // 4) Патчим Apollo cache для Moments вместо refetch
  const patchMomentsCache = useCallback(
    (ev: ReactionEvent) => {
      if (!enabled || !momentsVars) return;

      const bucketMs =
        ev.bucketMs ?? Math.floor(ev.trackPosMs / bucketSizeMs) * bucketSizeMs;

      client.cache.updateQuery<MomentsQuery, MomentsQueryVariables>(
        { query: MomentsDocument, variables: momentsVars },
        (prev) => {
          if (!prev) return prev;

          const existing = prev.moments ?? [];
          const idx = existing.findIndex(
            (m) => m.trackId === ev.trackId && m.bucketMs === bucketMs,
          );

          const upsertReaction = (moment: Moment): Moment => {
            const list = moment.topReactions ?? [];
            const rIdx = list.findIndex((r) => r.emoji === ev.emoji);

            let nextList = list;

            if (rIdx === -1) {
              nextList = [
                ...list,
                { emoji: ev.emoji, count: 1, guestIds: [ev.guestId] },
              ];
            } else {
              const r = list[rIdx];
              const guestIds = r.guestIds?.includes(ev.guestId)
                ? r.guestIds
                : [...(r.guestIds ?? []), ev.guestId];

              nextList = [
                ...list.slice(0, rIdx),
                {
                  ...r,
                  count: (r.count ?? 0) + 1,
                  guestIds,
                },
                ...list.slice(rIdx + 1),
              ];
            }

            // сортируем по count чтобы топ был топом
            nextList = [...nextList].sort((a, b) => (b.count ?? 0) - (a.count ?? 0));

            nextList = nextList.slice(0, 3);

            return {
              ...moment,
              total: (moment.total ?? 0) + 1,
              topReactions: nextList,
            };
          };

          let nextMoments: Moment[];

          if (idx === -1) {
            const newMoment: Moment = {
              trackId: ev.trackId,
              bucketMs,
              total: 1,
              topReactions: [{ emoji: ev.emoji, count: 1, guestIds: [ev.guestId] }],
            };

            nextMoments = [...existing, newMoment];
          } else {
            nextMoments = existing.map((m, i) =>
              i === idx ? upsertReaction(m) : m,
            );
          }

          // сорт по времени
          nextMoments = [...nextMoments].sort((a, b) => a.bucketMs - b.bucketMs);

          // лимит бакетов
          if (limitBuckets && nextMoments.length > limitBuckets) {
            nextMoments = nextMoments.slice(-limitBuckets);
          }

          return { ...prev, moments: nextMoments };
        },
      );
    },
    [client.cache, enabled, momentsVars, limitBuckets, bucketSizeMs],
  );

  const sendReaction = useCallback(
    async (emoji: string, trackPosMs: number, originX?: number) => {
      if (!code || !trackId || !guestId) return;

      // 1) локально — анимация сразу
      onBurst?.(emoji, originX);

      // 2) локально — обновляем moments кэш без refetch
      const bucketMs = Math.floor(trackPosMs / bucketSizeMs) * bucketSizeMs;
      const localSig = {
        emoji,
        guestId,
        trackId,
        bucketMs,
        trackPosMs,
        at: Date.now(),
      };
      lastLocalSigRef.current = localSig;

      const localEv = {
        __typename: "ReactionEvent" as const,
        id: `local:${localSig.at}:${Math.random()}`,
        code: code,
        guestId,
        trackId,
        emoji,
        bucketMs,
        trackPosMs,
        createdAt: new Date().toISOString(),
      } as unknown as ReactionEvent;

      // recentEvents — по желанию (для дебага/локальных эффектов)
      setRecentEvents((prev) => {
        const next = [...prev, localEv];
        return next.length > keepRecentEvents ? next.slice(-keepRecentEvents) : next;
      });

      patchMomentsCache(localEv);

      // 3) сервер — сохраняем эвент и разошлём по подписке другим
      await sendReactionMut({
        variables: {
          input: {
            code,
            guestId,
            trackId,
            trackPosMs,
            emoji,
          },
        },
      });
    },
    [
      code,
      trackId,
      guestId,
      onBurst,
      bucketSizeMs,
      keepRecentEvents,
      patchMomentsCache,
      sendReactionMut,
    ],
  );

  // 5) subscription -> добавляем в recentEvents + патчим moments cache
  useSubscription(ReactionAddedDocument, {
    skip: !enabled,
    variables: { code: code!, trackId: trackId! },
    onData: ({ data }) => {
      const ev = data.data?.reactionAdded;
      if (!ev) return;

      if (lastEventIdRef.current === ev.id) return;
      lastEventIdRef.current = ev.id;

      const bucketMs =
        ev.bucketMs ?? Math.floor(ev.trackPosMs / bucketSizeMs) * bucketSizeMs;

      // если это наш же эвент, который мы уже локально применили — не дублим
      const sig = lastLocalSigRef.current;
      const isLocalEcho =
        !!sig &&
        ev.guestId === sig.guestId &&
        ev.trackId === sig.trackId &&
        ev.emoji === sig.emoji &&
        Math.abs((ev.trackPosMs ?? 0) - sig.trackPosMs) <= 700 &&
        Math.abs(bucketMs - sig.bucketMs) <= bucketSizeMs &&
        Date.now() - sig.at <= 1500;

      if (isLocalEcho) {
        return;
      }

      // чужая реакция — анимация + обновление кэша
      onBurst?.(ev.emoji);

      setRecentEvents((prev) => {
        const next = [...prev, ev];
        return next.length > keepRecentEvents ? next.slice(-keepRecentEvents) : next;
      });

      patchMomentsCache(ev);
    },
  });

  const moments: Moment[] = momentsQ.data?.moments ?? [];

  return {
    moments,
    momentsQuery: momentsQ,
    sendReaction,
    sending: sendState.loading,
    recentEvents,
    error: momentsQ.error ?? sendState.error,
    loading: momentsQ.loading,
  };
}
