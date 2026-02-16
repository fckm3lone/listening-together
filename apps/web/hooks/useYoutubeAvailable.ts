// src/hooks/useYoutubeAvailable.ts
"use client";

import { YoutubeVideoDocument } from "@/graphql/generated";
import { useApolloClient } from "@apollo/client/react";
import { useCallback, useEffect, useRef, useState } from "react";

type YoutubeAvailability = {
  available: boolean | null; // null = не проверяли / нет trackId
  checking: boolean;
  error: string | null;
  retry: () => void;
};

const GEO_REQUEST_TIMEOUT_MS = 2500;
const DEFAULT_BLOCKED_COUNTRIES = "RU";

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => {
      window.setTimeout(() => reject(new Error("GEO_TIMEOUT")), timeoutMs);
    }),
  ]);
}

function parseBlockedCountries(raw?: string | null): Set<string> {
  const value = (raw ?? DEFAULT_BLOCKED_COUNTRIES).trim();
  if (!value) return new Set();
  return new Set(
    value
      .split(",")
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean),
  );
}

async function fetchCountryCode(signal?: AbortSignal): Promise<string | null> {
  // Primary source.
  const ipapi = withTimeout(
    fetch("https://ipapi.co/country/", { signal, cache: "no-store" }),
    GEO_REQUEST_TIMEOUT_MS,
  )
    .then(async (res) => (res.ok ? (await res.text()).trim().toUpperCase() : null))
    .catch(() => null);

  const first = await ipapi;
  if (first && /^[A-Z]{2}$/.test(first)) return first;

  // Fallback source.
  const ipwho = withTimeout(
    fetch("https://ipwho.is/", { signal, cache: "no-store" }),
    GEO_REQUEST_TIMEOUT_MS,
  )
    .then(async (res) => {
      if (!res.ok) return null;
      const data = (await res.json()) as { country_code?: string };
      return data.country_code?.trim().toUpperCase() ?? null;
    })
    .catch(() => null);

  const second = await ipwho;
  if (second && /^[A-Z]{2}$/.test(second)) return second;

  return null;
}

export function useYoutubeAvailable(trackId?: string | null): YoutubeAvailability {
  const client = useApolloClient();

  const [available, setAvailable] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // nonce для retry, чтобы эффект гарантированно перезапускался
  const [retryNonce, setRetryNonce] = useState(0);

  // чтобы не спамить одинаковыми проверками при одном и том же id
  const lastCheckedKeyRef = useRef<string | null>(null);

  const retry = useCallback(() => {
    lastCheckedKeyRef.current = null;
    setRetryNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    const id = trackId ?? null;

    if (!id) {
      setAvailable(null);
      setChecking(false);
      setError(null);
      lastCheckedKeyRef.current = null;
      return;
    }

    const key = `${id}:${retryNonce}`;
    if (lastCheckedKeyRef.current === key) return;
    lastCheckedKeyRef.current = key;

    let cancelled = false;
    const abortController = new AbortController();

    (async () => {
      try {
        setChecking(true);
        setError(null);

        const blockedCountries = parseBlockedCountries(
          process.env.YT_BLOCKED_COUNTRIES,
        );
        if (blockedCountries.size) {
          const country = await fetchCountryCode(abortController.signal);
          if (cancelled) return;

          if (country && blockedCountries.has(country)) {
            setAvailable(false);
            setError(`GEO_BLOCKED_${country}`);
            return;
          }
        }

        const res = await client.query({
          query: YoutubeVideoDocument,
          variables: { id },
          fetchPolicy: "network-only",
        });

        if (cancelled) return;

        const video = res.data?.youtubeVideo;
        const okMeta = !!video?.id;

        if (!okMeta) {
          setAvailable(false);
          setError("VIDEO_UNAVAILABLE");
          return;
        }

        const thumb = video.thumbnailUrl ?? undefined;

        if (!thumb) {
          setAvailable(false);
          setError("THUMBNAIL_MISSING");
          return;
        }

        setAvailable(true);
      } catch (e: unknown) {
        if (cancelled) return;
        setAvailable(false);
        setError(e instanceof Error ? e.message : "NETWORK_ERROR");
      } finally {
        if (cancelled) return;
        setChecking(false);
      }
    })();

    return () => {
      cancelled = true;
      abortController.abort();
    };
  }, [client, trackId, retryNonce]);

  return { available, checking, error, retry };
}
