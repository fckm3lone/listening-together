// src/hooks/useYoutubeAvailable.ts
"use client";

import { YoutubeVideoDocument } from "@/graphql/generated";
import { useApolloClient } from "@apollo/client/react";
import { useEffect, useRef, useState, useCallback } from "react";

type YoutubeAvailability = {
  available: boolean | null; // null = не проверяли / нет trackId
  checking: boolean;
  error: string | null;
  retry: () => void;
};

export function useYoutubeAvailable(trackId?: string | null): YoutubeAvailability {
  const client = useApolloClient();

  const [available, setAvailable] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lastCheckedRef = useRef<string | null>(null);
  const bumpRef = useRef(0); // для retry
  const [, force] = useState(0);

  const retry = useCallback(() => {
    // сбрасываем lastChecked чтобы проверка точно прошла снова
    lastCheckedRef.current = null;
    bumpRef.current++;
    force((x) => x + 1);
  }, []);

  useEffect(() => {
    const id = trackId ?? null;

    if (!id) {
      setAvailable(null);
      setChecking(false);
      setError(null);
      lastCheckedRef.current = null;
      return;
    }

    if (lastCheckedRef.current === id) return;
    lastCheckedRef.current = id;

    let cancelled = false;
    setChecking(true);
    setError(null);

    client
      .query({
        query: YoutubeVideoDocument,
        variables: { id },
        fetchPolicy: "network-only",
      })
      .then((res) => {
        if (cancelled) return;
        const ok = !!res.data?.youtubeVideo?.id;
        setAvailable(ok);
        if (!ok) setError("VIDEO_UNAVAILABLE");
      })
      .catch((e) => {
        if (cancelled) return;
        setAvailable(false);
        setError(e?.message ?? "NETWORK_ERROR");
      })
      .finally(() => {
        if (cancelled) return;
        setChecking(false);
      });

    return () => {
      cancelled = true;
    };
    // bumpRef нужен, чтобы retry мог перезапускать useEffect
  }, [client, trackId, bumpRef.current]); // eslint-disable-line react-hooks/exhaustive-deps

  return { available, checking, error, retry };
}
