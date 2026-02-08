"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Script from "next/script";
import type { PlaybackState } from "@/graphql/generated";

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YoutubePlayerProps {
  playback: PlaybackState | null | undefined;
  isHost: boolean;

  onPlay: (posMs?: number) => Promise<void>;
  onPause: (posMs?: number) => Promise<void>;
  onSeek: (posMs: number) => Promise<void>;
  onHeartbeat: (posMs: number) => Promise<void>;
  onEnded: (trackId: string) => Promise<void>;
  onProgressMs: (ms: number) => void;
  onDurationMs: (ms: number) => void;

  /**
   * Optional: exposes a local seek handler (ms) so parent components (timeline) can seek the player.
   * We do immediate local seek + debounced server seek.
   */
  bindSeekMs?: (fn: (ms: number) => void) => void;
}

export function YoutubePlayer({
  playback,
  isHost,
  onPlay,
  onPause,
  onSeek,
  onHeartbeat,
  onEnded,
  onProgressMs,
  onDurationMs,
  bindSeekMs,
}: YoutubePlayerProps) {
  const containerId = "yt-player";

  const playerRef = useRef<any>(null);
  const readyRef = useRef(false);
  const applyingRemoteRef = useRef(false);
  const lastTrackRef = useRef<{ id: string; ts: number } | null>(null);
  const pendingAutoplayRef = useRef<string | null>(null);
  const lastCueAtRef = useRef<number>(0);
  const onPlayRef = useRef(onPlay);
  const onPauseRef = useRef(onPause);
  const onHeartbeatRef = useRef(onHeartbeat);
  const onEndedRef = useRef(onEnded);
  const onProgressMsRef = useRef(onProgressMs);
  const onDurationMsRef = useRef(onDurationMs);
  const lastEndedRef = useRef<{ id: string; ts: number } | null>(null);

  const [apiReady, setApiReady] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const unlockedRef = useRef(false);
  const seekingRef = useRef(false);
  const lastPolledPosMsRef = useRef<number | null>(null);
  const lastSeekSentAtRef = useRef(0);

  // --- local seek (timeline) -> immediate iframe seek + debounced server seek ---
  const seekDebounceRef = useRef<number | null>(null);

  const clamp = (n: number, min: number, max: number) =>
    Math.max(min, Math.min(max, n));

  const handleSeekMs = (ms: number) => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;

    const durSec = p.getDuration?.() ?? 0;
    if (!durSec || durSec <= 0) return;

    const durMs = Math.floor(durSec * 1000);
    // Avoid seeking beyond the end; otherwise YouTube may instantly end the video.
    const nextMs = clamp(Math.floor(ms), 0, Math.max(0, durMs - 250));

    // Detect whether we should keep paused state.
    const state = p.getPlayerState?.();
    const wasPlaying = state === 1 || state === 3;

    // Mark as seeking so stateChange handler doesn't interpret it as a pause signal.
    seekingRef.current = true;

    // 1) Immediate local seek (UX)
    try {
      p.seekTo?.(nextMs / 1000, true);
    } catch {}

    // 2) If the video was paused, keep it paused after seek.
    if (!wasPlaying) {
      window.setTimeout(() => {
        try {
          p.pauseVideo?.();
        } catch {}
      }, 50);
    }

    // allow stateChange again shortly
    window.setTimeout(() => {
      seekingRef.current = false;
    }, 250);

    // 3) Debounced server seek so others sync
    if (seekDebounceRef.current) window.clearTimeout(seekDebounceRef.current);
    seekDebounceRef.current = window.setTimeout(() => {
      void onSeek(nextMs);
    }, 180);
  };

  // Expose handleSeekMs to parent (timeline)
  useEffect(() => {
    if (!bindSeekMs) return;
    bindSeekMs(handleSeekMs);
    return () => {
      // cleanup any pending debounce
      if (seekDebounceRef.current) {
        window.clearTimeout(seekDebounceRef.current);
        seekDebounceRef.current = null;
      }
    };
  }, [bindSeekMs]);

  useEffect(() => {
    unlockedRef.current = unlocked;
  }, [unlocked]);

  useEffect(() => {
    onPlayRef.current = onPlay;
  }, [onPlay]);

  useEffect(() => {
    onPauseRef.current = onPause;
  }, [onPause]);

  useEffect(() => {
    onHeartbeatRef.current = onHeartbeat;
  }, [onHeartbeat]);

  useEffect(() => {
    onEndedRef.current = onEnded;
  }, [onEnded]);

  useEffect(() => {
    onProgressMsRef.current = onProgressMs;
  }, [onProgressMs]);

  useEffect(() => {
    onDurationMsRef.current = onDurationMs;
  }, [onDurationMs]);

  // ---- вычисляем желаемое состояние ----
  const desired = useMemo(() => {
    if (!playback?.trackId) return null;

    const now = Date.now();
    const drift = playback.isPlaying ? Math.max(0, now - playback.serverTs) : 0;

    return {
      trackId: playback.trackId,
      isPlaying: playback.isPlaying,
      // raw position as stored by server (do NOT add drift)
      serverPosMs: playback.positionMs,
      // drifted position used only for resync once the video is loaded/playing
      expectedPosMs: playback.positionMs + drift,
    };
  }, [playback]);

  // ---- YouTube API ready ----
  useEffect(() => {
    if (window.YT?.Player) {
      setApiReady(true);
      return;
    }
    window.onYouTubeIframeAPIReady = () => setApiReady(true);
  }, []);

  // ---- create player ----
  useEffect(() => {
    if (!apiReady) return;
    if (playerRef.current) return;

    playerRef.current = new window.YT.Player(containerId, {
      height: "100%",
      width: "100%",
      playerVars: {
        playsinline: 1,
        modestbranding: 1,
        rel: 0,
        origin: typeof window !== "undefined" ? window.location.origin : undefined,
      },
      events: {
        onReady: () => {
          readyRef.current = true;
          setPlayerReady(true);
          try {
            const posSec = playerRef.current?.getCurrentTime?.();
            if (typeof posSec === "number" && isFinite(posSec)) {
              onProgressMsRef.current?.(Math.floor(posSec * 1000));
            }
            const durSec = playerRef.current?.getDuration?.();
            if (typeof durSec === "number" && isFinite(durSec) && durSec > 0) {
              onDurationMsRef.current?.(Math.floor(durSec * 1000));
            }
          } catch {}
        },

        onStateChange: (e: any) => {
          console.log(
            "[YT stateChange]",
            "state=",
            e.data,
            "hidden=",
            document.hidden,
            "applyingRemote=",
            applyingRemoteRef.current,
          );
          if (applyingRemoteRef.current) return;

          const p = playerRef.current;
          if (!p) return;
          // Any real playback state change coming from the user implies a user gesture.
          // Once unlocked, subsequent programmatic play is allowed in this tab.
          if (!unlockedRef.current && (e.data === 1 || e.data === 2)) {
            setUnlocked(true);
          }

          // If we cued a track while unlocked+playing, start it once the iframe reports it's ready.
          if (
            unlockedRef.current &&
            (e.data === 5 || e.data === 3) &&
            pendingAutoplayRef.current
          ) {
            const vid = p.getVideoData?.()?.video_id;
            if (vid && vid === pendingAutoplayRef.current) {
              pendingAutoplayRef.current = null;
              try {
                p.playVideo();
              } catch {}
            }
          }

          const posMs = Math.floor(p.getCurrentTime() * 1000);
          const allowSignal = unlockedRef.current;

          // YT states:
          // -1 unstarted, 0 ended, 1 playing, 2 paused, 3 buffering
          if (e.data === 1) {
            if (allowSignal) void onPlayRef.current(posMs);
          } else if (e.data === 2) {
            if (document.hidden) return;
            if (seekingRef.current) return;
            if (allowSignal) void onPauseRef.current(posMs);
          } else if (e.data === 0) {
            const vid = p.getVideoData?.()?.video_id;
            if (vid && isHost) {
              const last = lastEndedRef.current;
              const now = Date.now();
              if (!last || last.id !== vid || now - last.ts > 2000) {
                lastEndedRef.current = { id: vid, ts: now };
                void onEndedRef.current(vid);
              }
            }
          }
        },
      },
    });

    return () => {
      try {
        playerRef.current?.destroy?.();
      } catch {}
      playerRef.current = null;
      readyRef.current = false;
      setPlayerReady(false);
      lastTrackRef.current = null;
    };
  }, [apiReady]);

  // ---- apply remote playback ----
  useEffect(() => {
    const p = playerRef.current;
    if (!p || !readyRef.current || !desired) return;

    applyingRemoteRef.current = true;

    try {
      const currentVideoId = p.getVideoData?.()?.video_id;
      const now = Date.now();
      const firstState = p.getPlayerState?.();
      // смена трека
      if (currentVideoId !== desired.trackId) {
        const last = lastTrackRef.current;
        const shouldRetry =
          !last ||
          last.id !== desired.trackId ||
          (firstState === -1 && now - last.ts > 8000);
        if (shouldRetry) {
          lastTrackRef.current = { id: desired.trackId, ts: now };
          // Autoplay-safe: cue the video first. We'll only start playing once the user has interacted.
          lastCueAtRef.current = now;
          p.cueVideoById(desired.trackId, desired.serverPosMs / 1000);
          if (unlocked && desired.isPlaying) {
            // Start once the iframe signals CUED/BUFFERING in onStateChange.
            pendingAutoplayRef.current = desired.trackId;
          } else {
            pendingAutoplayRef.current = null;
          }
        }
      }

      // Before the user unlocks playback, do not try to constantly resync position or force play.
      // This prevents repetitive requests/commands while the browser blocks autoplay.
      if (!unlocked) {
        return;
      }

      // Avoid seeking immediately after cue/load; the player time can be unreliable for a moment.
      if (Date.now() - lastCueAtRef.current < 1500) {
        return;
      }

      const curPosMs = Math.floor(p.getCurrentTime() * 1000);

      // Clamp target position to the actual video duration when available.
      // If we seek beyond duration, the video can immediately end.
      const durSec = p.getDuration?.();
      const durMs =
        typeof durSec === "number" && isFinite(durSec) && durSec > 0
          ? durSec * 1000
          : null;
      const targetPosMs =
        durMs != null
          ? Math.min(desired.expectedPosMs, Math.max(0, durMs - 500))
          : desired.expectedPosMs;

      const diff = Math.abs(curPosMs - targetPosMs);

      // если рассинхрон > 2.5s — ресинк
      if (diff > 2500) {
        seekingRef.current = true;
        p.seekTo(targetPosMs / 1000, true);
      }

      setTimeout(() => {
        seekingRef.current = false;
      }, 500);

      const playerState = p.getPlayerState?.();
      if (desired.isPlaying) {
        if (playerState !== 1 && playerState !== 3) {
          if (unlocked) {
            try {
              p.playVideo();
            } catch {}
          }
        }
      } else {
        if (playerState === 1 || playerState === 3) {
          try {
            p.pauseVideo();
          } catch {}
        }
      }
    } finally {
      setTimeout(() => {
        applyingRemoteRef.current = false;
      }, 150);
    }
  }, [desired, unlocked, playerReady]);

  // ---- local progress/duration feed for UI (timeline) ----
  useEffect(() => {
    if (!playerReady) return;
    const p = playerRef.current;
    if (!p || !readyRef.current) return;

    const id = window.setInterval(() => {
      const pl = playerRef.current;
      if (!pl || !readyRef.current) return;

      try {
        const posSec = pl.getCurrentTime?.();
        if (typeof posSec === "number" && isFinite(posSec)) {
          onProgressMsRef.current?.(Math.floor(posSec * 1000));
        }

        const durSec = pl.getDuration?.();
        if (typeof durSec === "number" && isFinite(durSec) && durSec > 0) {
          onDurationMsRef.current?.(Math.floor(durSec * 1000));
        }
      } catch {
        // ignore
      }
    }, 250);

    return () => window.clearInterval(id);
  }, [playerReady]);

  // ---- heartbeat (host only) ----
  useEffect(() => {
    if (!isHost) return;
    if (!unlocked) return;
    if (!playback?.isPlaying) return;
    if (!playerRef.current) return;

    const interval = setInterval(() => {
      const p = playerRef.current;
      if (!p) return;

      const state = p.getPlayerState?.();
      // Only heartbeat while the iframe is actually playing/buffering.
      if (state !== 1 && state !== 3) return;

      const posMs = Math.floor(p.getCurrentTime() * 1000);

      // Send heartbeat ONLY when host is meaningfully out of sync with server.
      // Expected position is the server-stored position plus drift since serverTs.
      const serverTs = playback?.serverTs;
      const serverPosMs = playback?.positionMs ?? 0;
      if (typeof serverTs !== "number") return;

      const expectedPosMs = serverPosMs + Math.max(0, Date.now() - serverTs);
      const diffMs = Math.abs(posMs - expectedPosMs);

      // Threshold: 3.5s
      if (diffMs < 3500) return;

      void onHeartbeatRef.current(posMs);
    }, 6000);

    return () => clearInterval(interval);
  }, [
    isHost,
    unlocked,
    playback?.isPlaying,
    playback?.positionMs,
    playback?.serverTs,
  ]);

  // ---- sync seek while paused (any client) ----
  useEffect(() => {
    if (!unlocked) return;
    if (!playback?.trackId) return;
    if (!playerRef.current) return;

    const interval = setInterval(() => {
      const p = playerRef.current;
      if (!p) return;
      if (document.hidden) return;
      if (applyingRemoteRef.current) return;
      if (seekingRef.current) return;

      const state = p.getPlayerState?.();
      // Only detect scrubs while paused
      if (state !== 2) {
        lastPolledPosMsRef.current = null;
        return;
      }

      const posMs = Math.floor(p.getCurrentTime() * 1000);

      // First sample while paused
      if (lastPolledPosMsRef.current == null) {
        lastPolledPosMsRef.current = posMs;
        return;
      }

      const prevMs = lastPolledPosMsRef.current;
      lastPolledPosMsRef.current = posMs;

      // If user scrubbed while paused, currentTime jumps.
      const jumped = Math.abs(posMs - prevMs) > 300;
      if (!jumped) return;

      // While paused, server position should match; if it differs, publish seek.
      const serverPos = playback.positionMs ?? 0;
      const diffFromServer = Math.abs(posMs - serverPos);
      if (diffFromServer < 400) return;

      // Throttle to avoid spamming during dragging
      const now = Date.now();
      if (now - lastSeekSentAtRef.current < 250) return;
      lastSeekSentAtRef.current = now;

      void onSeek(posMs);
    }, 200);

    return () => clearInterval(interval);
  }, [unlocked, playback?.trackId, playback?.positionMs]);

  useEffect(() => {
    return () => {
      if (seekDebounceRef.current) {
        window.clearTimeout(seekDebounceRef.current);
        seekDebounceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-black">
      <Script src="https://www.youtube.com/iframe_api" strategy="afterInteractive" />
      <div id={containerId} className="aspect-video w-full" />
      {!unlocked && playback?.trackId && (
        <button
          type="button"
          className="absolute inset-0 flex items-center justify-center bg-black/60 text-white"
          onClick={() => {
            setUnlocked(true);
            if (playback?.trackId && playback.isPlaying) {
              pendingAutoplayRef.current = playback.trackId;
            }
            try {
              playerRef.current?.playVideo?.();
            } catch {}
          }}
        >
          <span className="max-w-30 rounded-lg bg-white/10 px-2 py-3 text-sm font-medium backdrop-blur">
            Click to start playback
          </span>
        </button>
      )}
    </div>
  );
}
