import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Moment } from "@/graphql/generated";

type TooltipReaction = {
  emoji: string;
  guestIds: string[];
  count: number;
};

interface TimelineReactionsProps {
  moments: Moment[];
  durationMs: number;
  positionMs: number;
  onSeekMs: (ms: number) => void;

  resolveGuest: (guestId: string) => { avatar: string; nickname: string } | null;
}

export function TimelineReactions({
  moments,
  durationMs,
  positionMs,
  onSeekMs,
  resolveGuest,
}: TimelineReactionsProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const [timelineWidth, setTimelineWidth] = useState(0);

  const longPressTimerRef = useRef<number | null>(null);
  const longPressFiredRef = useRef(false);

  const clearLongPress = useCallback(() => {
    if (longPressTimerRef.current != null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearLongPress();
  }, [clearLongPress]);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const ro = new ResizeObserver(() => {
      setTimelineWidth(el.getBoundingClientRect().width);
    });

    // initial
    setTimelineWidth(el.getBoundingClientRect().width);
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  const durationSec = Math.max(0, Math.floor(durationMs / 1000));
  const currentSec = Math.max(0, Math.floor(positionMs / 1000));

  const progress = durationMs > 0 ? (positionMs / durationMs) * 100 : 0;

  const markers = useMemo(() => {
    if (durationMs <= 0)
      return [] as Array<{
        key: string;
        left: number;
        bucketStartMs: number;
        top3: { emoji: string }[];
        tooltip: {
          bucketStartMs: number;
          reactions: TooltipReaction[];
        };
      }>;

    // Normalize and sort by time
    const base = moments
      .filter((m) => m.bucketMs >= 0 && m.bucketMs <= durationMs)
      .slice()
      .sort((a, b) => a.bucketMs - b.bucketMs);

    if (!base.length) return [];

    // Infer server bucket step (ms) from adjacent differences
    let stepMs = 5000;
    for (let i = 1; i < base.length; i++) {
      const d = base[i]!.bucketMs - base[i - 1]!.bucketMs;
      if (d > 0) {
        stepMs = d;
        break;
      }
    }

    // Mobile strategy: render 2x wider buckets to avoid overlaps.
    // Example: server buckets 0-5,5-10,10-15 -> mobile buckets 0-10,10-20,...
    const isMobile = timelineWidth > 0 && timelineWidth < 520;
    const displaySpanMs = isMobile ? stepMs * 2 : stepMs;

    type Agg = {
      bucketStartMs: number;
      // emoji -> { count, guestIds(set) }
      byEmoji: Map<string, { count: number; guestIds: Set<string> }>;
      total: number;
    };

    const byBucket = new Map<number, Agg>();

    for (const m of base) {
      const bucketStartMs = Math.floor(m.bucketMs / displaySpanMs) * displaySpanMs;

      let agg = byBucket.get(bucketStartMs);
      if (!agg) {
        agg = {
          bucketStartMs,
          byEmoji: new Map(),
          total: 0,
        };
        byBucket.set(bucketStartMs, agg);
      }

      agg.total += m.total ?? 0;

      for (const r of m.topReactions) {
        const cur = agg.byEmoji.get(r.emoji) ?? {
          count: 0,
          guestIds: new Set<string>(),
        };
        cur.count += r.count ?? 0;
        for (const gid of r.guestIds ?? []) cur.guestIds.add(gid);
        agg.byEmoji.set(r.emoji, cur);
      }
    }

    const sortedBuckets = Array.from(byBucket.values()).sort(
      (a, b) => a.bucketStartMs - b.bucketStartMs,
    );

    return sortedBuckets.map((b) => {
      const left = (b.bucketStartMs / durationMs) * 100;

      const reactions: TooltipReaction[] = Array.from(b.byEmoji.entries())
        .map(([emoji, v]) => ({
          emoji,
          count: v.count,
          guestIds: Array.from(v.guestIds),
        }))
        .sort((a, b) => b.count - a.count);

      const top3 = reactions.slice(0, 3).map((r) => ({ emoji: r.emoji }));

      return {
        key: String(b.bucketStartMs),
        left,
        bucketStartMs: b.bucketStartMs,
        top3,
        tooltip: { bucketStartMs: b.bucketStartMs, reactions },
      };
    });
  }, [moments, durationMs, timelineWidth]);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current || durationMs <= 0) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.min(1, Math.max(0, x / rect.width));
    const ms = Math.floor(percentage * durationMs);
    onSeekMs(ms);
  };

  return (
    <div className="mt-10 space-y-3">
      {/* Timeline */}
      <div
        ref={timelineRef}
        className="group bg-card/50 relative h-2 cursor-pointer overflow-visible rounded-full"
        onClick={handleTimelineClick}
      >
        {/* Background track */}
        <div className="from-primary/20 to-accent/20 absolute inset-0 rounded-full bg-gradient-to-r" />

        {/* Progress bar */}
        <motion.div
          className="from-primary to-accent shadow-primary/30 absolute top-0 left-0 h-full rounded-full bg-gradient-to-r shadow-lg"
          style={{ width: `${progress}%` }}
          initial={false}
          transition={{ duration: 0.1 }}
        />

        {/* Current time indicator */}
        <motion.div
          className="border-primary absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 bg-white shadow-lg"
          style={{ left: `${progress}%`, marginLeft: "-8px" }}
          whileHover={{ scale: 1.3 }}
        />

        {/* Reaction markers */}
        {markers.map(({ key, left, bucketStartMs, top3, tooltip }) => {
          const isHovered = hoveredKey === key;

          return (
            <motion.div
              key={key}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%` }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.2 }}
              onHoverStart={() => setHoveredKey(key)}
              onHoverEnd={() => setHoveredKey(null)}
              onPointerDown={(e) => {
                // Long-press (mobile): show tooltip without seeking
                // We use pointer events so it works on touch.
                longPressFiredRef.current = false;
                clearLongPress();

                // Only start long-press on touch pointers
                if ((e as any).pointerType === "touch") {
                  longPressTimerRef.current = window.setTimeout(() => {
                    longPressFiredRef.current = true;
                    setHoveredKey(key);
                  }, 300);
                }
              }}
              onPointerUp={(e) => {
                const wasLong = longPressFiredRef.current;
                clearLongPress();

                // If it was a long-press, keep tooltip open and do not seek.
                if (wasLong) {
                  e.preventDefault();
                  e.stopPropagation();
                  return;
                }

                // Otherwise treat as a normal tap/click
                e.stopPropagation();
                onSeekMs(bucketStartMs);

                // tap-to-toggle tooltip for mobile
                setHoveredKey((prev) => (prev === key ? null : key));
              }}
              onPointerCancel={() => {
                clearLongPress();
              }}
              onPointerLeave={() => {
                clearLongPress();
              }}
            >
              <div className="relative">
                {/* bubble on timeline */}
                <div className="border-border/50 bg-card/70 flex aspect-square items-center rounded-full border px-1 py-0 shadow-xl backdrop-blur-xs sm:px-1">
                  <span className="text-[13px] sm:text-base">
                    {top3[0]?.emoji ?? "✨"}
                  </span>
                </div>

                {/* Hover tooltip */}
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full left-1/2 z-50 mb-3 min-w-max -translate-x-1/2"
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    <div className="border-border bg-card/95 rounded-xl border p-3 shadow-2xl backdrop-blur-xl">
                      <div className="space-y-2">
                        {tooltip.reactions.map((r, idx) => (
                          <div
                            key={`${r.emoji}-${idx}`}
                            className="flex items-center gap-3"
                          >
                            <span className="text-2xl">{r.emoji}</span>

                            <div className="flex items-center">
                              <div className="flex -space-x-2">
                                {r.guestIds.slice(0, 3).map((gid, uIdx) => {
                                  const meta = resolveGuest(gid);
                                  const avatar = meta?.avatar ?? "🙂";
                                  const nickname = meta?.nickname ?? gid;

                                  return avatar &&
                                    avatar.startsWith &&
                                    avatar.startsWith("http") ? (
                                    <img
                                      src={avatar}
                                      alt={nickname}
                                      key={gid}
                                      className="h-5 w-5 rounded-full object-cover"
                                    />
                                  ) : (
                                    <div
                                      key={gid}
                                      className="bg-secondary flex h-5 w-5 items-center justify-center rounded-full text-center text-sm"
                                    >
                                      {avatar}
                                    </div>
                                  );
                                })}
                              </div>

                              {r.guestIds.length > 3 && (
                                <span className="text-muted-foreground ml-2 text-sm font-medium">
                                  +{r.guestIds.length - 3}
                                </span>
                              )}
                            </div>

                            <span className="text-muted-foreground ml-1 text-xs">
                              {r.count}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="text-muted-foreground mt-2 text-xs">
                        {formatTime(Math.floor(tooltip.bucketStartMs / 1000))}
                      </div>
                    </div>

                    <div className="border-t-card/95 absolute top-full left-1/2 h-0 w-0 -translate-x-1/2 border-t-8 border-r-8 border-l-8 border-r-transparent border-l-transparent" />
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Time labels */}
      <div className="text-muted-foreground flex justify-between px-1 text-xs">
        <span>{formatTime(currentSec)}</span>
        <span>{formatTime(durationSec)}</span>
      </div>
    </div>
  );
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
