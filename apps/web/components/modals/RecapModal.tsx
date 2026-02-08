"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Flame,
  MessageCircle,
  Music2,
  Users,
  Trophy,
  Play,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { RoomRecapQuery } from "@/graphql/generated";

type Recap = NonNullable<RoomRecapQuery["roomRecap"]>;

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  recap?: Recap | null;
  loading?: boolean;
  onPlayMoment: (trackId: string, bucketStartMs: number) => Promise<void> | void;
  onRefetch: () => Promise<any>;
  resolveGuest?: (
    guestId: string,
  ) => { avatar?: string | null; nickname?: string | null } | null | undefined;
};

function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    // Safari < 14 fallback
    if ("addEventListener" in mql) {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    }
    // @ts-expect-error - legacy
    mql.addListener(onChange);
    // @ts-expect-error - legacy
    return () => mql.removeListener(onChange);
  }, [query]);

  return matches;
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function RecapModal({
  open,
  onOpenChange,
  recap,
  loading,
  onPlayMoment,
  onRefetch,
  resolveGuest,
}: Props) {
  const bestTracks = recap?.bestTracks ?? [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "bg-card/70 border-border rounded-2xl backdrop-blur-xl",
          // Mobile: keep dialog within viewport and allow inner scrolling
          "w-[calc(100vw-1.5rem)] max-w-[calc(100vw-1.5rem)]",
          "max-h-[85vh] overflow-x-hidden overflow-y-auto",
          // Desktop
          "sm:max-w-3xl",
        )}
      >
        <DialogHeader className="space-y-1">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Sparkles className="text-primary h-5 w-5" />
            Room Recap
            <button
              type="button"
              aria-label="Refresh recap"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!loading) onRefetch();
              }}
              className={cn(
                "ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full",
                "transition-transform duration-200",
                loading ? "cursor-wait opacity-80" : "hover:scale-[1.06]",
              )}
            >
              <RefreshCw
                className={cn(
                  "text-primary-foreground/90 h-4.5 w-4.5 transition-transform duration-300",
                  loading ? "animate-spin" : "rotate-90 hover:rotate-180",
                )}
              />
            </button>
          </DialogTitle>
          <p className="text-muted-foreground text-xs">
            Best tracks and moments based on reactions.
          </p>
        </DialogHeader>

        {/* body */}
        <div className="space-y-6 pb-2">
          {/* totals */}
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard
              icon={<Music2 className="text-primary h-4 w-4" />}
              label="Tracks"
              value={loading ? "—" : String(recap?.totals?.tracksPlayed ?? 0)}
            />
            <StatCard
              icon={<MessageCircle className="text-primary h-4 w-4" />}
              label="Messages"
              value={loading ? "—" : String(recap?.totals?.messages ?? 0)}
            />
            <StatCard
              icon={<Flame className="text-primary h-4 w-4" />}
              label="Reactions"
              value={loading ? "—" : String(recap?.totals?.reactions ?? 0)}
            />
            <StatCard
              icon={<Users className="text-primary h-4 w-4" />}
              label="Members"
              value={loading ? "—" : String(recap?.totals?.uniqueMembers ?? 0)}
            />
          </section>

          {/* best tracks */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="text-primary h-4 w-4" />
                <h3 className="text-sm font-semibold">Best moments</h3>
              </div>
              <span className="text-muted-foreground text-xs">
                Tap a moment to jump there
              </span>
            </div>

            <div className="space-y-3">
              {loading ? (
                <SkeletonList />
              ) : bestTracks.length === 0 ? (
                <div className="text-muted-foreground border-border/60 bg-card/40 rounded-xl border p-4 text-sm">
                  No recap yet. Add reactions while listening — moments will appear
                  here.
                </div>
              ) : (
                bestTracks.map((t) => (
                  <BestTrackRow
                    key={t.trackId}
                    track={t}
                    onPlayMoment={async (bucketStartMs) => {
                      await onPlayMoment(t.trackId, bucketStartMs);
                      // close after jump
                      onOpenChange(false);
                    }}
                  />
                ))
              )}
            </div>
          </section>

          {/* contributors */}
          <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <ContribCard
              title="Top adders"
              items={recap?.topTrackAdders ?? []}
              resolveGuest={resolveGuest}
            />
            <ContribCard
              title="Top chatters"
              items={recap?.topChatters ?? []}
              resolveGuest={resolveGuest}
            />
            <ContribCard
              title="Top reactors"
              items={recap?.topReactors ?? []}
              resolveGuest={resolveGuest}
            />
          </section>

          <div className="flex justify-end">
            <Button variant="secondary" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="border-border/60 bg-card/40 flex items-center gap-3 rounded-2xl border p-3 shadow-sm backdrop-blur-md">
      <div className="bg-primary/10 flex h-9 w-9 items-center justify-center rounded-xl">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-muted-foreground text-xs">{label}</div>
        <div className="truncate text-lg font-semibold">{value}</div>
      </div>
    </div>
  );
}

function BestTrackRow({
  track,
  onPlayMoment,
}: {
  track: Recap["bestTracks"][number];
  onPlayMoment: (bucketStartMs: number) => void;
}) {
  const v = track.youtubeVideo;
  const durationMs = (v?.durationSec ?? 0) * 1000;
  const moments = track.moments ?? [];

  return (
    <div className="border-border/60 bg-card/40 overflow-hidden rounded-2xl border p-2.5 shadow-sm backdrop-blur-md min-[450px]:p-3">
      <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-3 min-[450px]:flex min-[450px]:min-w-0 min-[450px]:items-center">
        {/* thumbnail */}
        <div className="relative shrink-0">
          {v?.thumbnailUrl ? (
            <img
              src={v.thumbnailUrl}
              alt={v.title}
              className="h-14 w-[92px] rounded-xl object-cover min-[450px]:w-24"
            />
          ) : (
            <div className="bg-muted h-14 w-[92px] rounded-xl min-[450px]:w-24" />
          )}
          <div className="bg-card/70 absolute bottom-1 left-1 rounded-md px-1.5 py-0.5 text-[10px] backdrop-blur">
            {formatDuration(durationMs)}
          </div>
        </div>

        {/* info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="w-0 min-w-0 flex-1">
              <div className="truncate text-sm font-semibold">
                {v?.title ?? "Unknown track"}
              </div>
              <div className="text-muted-foreground truncate text-xs">
                {v?.channelTitle ?? ""}
              </div>
            </div>

            <Badge className="bg-primary/15 text-primary border-primary/20 shrink-0 px-2 py-0.5 text-[11px]">
              {track.reactionsCount} reacts
            </Badge>
          </div>

          {/* timeline (full width) */}
          <RecapTimeline
            durationMs={durationMs}
            moments={moments.map((m: any) => {
              // normalize into a flat string[] (max 3)
              const raw = (m as any).topEmojis as unknown;
              const emojis: string[] = Array.isArray(raw)
                ? (raw as unknown[])
                    .flatMap((x) => (Array.isArray(x) ? x : [x]))
                    .filter(
                      (x): x is string => typeof x === "string" && x.length > 0,
                    )
                    .slice(0, 3)
                : typeof (m as any).topEmoji === "string"
                  ? [(m as any).topEmoji]
                  : [];

              return {
                bucketStartMs: m.bucketStartMs,
                count: m.count,
                emojis,
              };
            })}
            onPlayMoment={onPlayMoment}
          />
        </div>
      </div>
    </div>
  );
}

function RecapTimeline({
  durationMs,
  moments,
  onPlayMoment,
}: {
  durationMs: number;
  moments: Array<{ bucketStartMs: number; count: number; emojis: string[] }>;
  onPlayMoment: (bucketStartMs: number) => void;
}) {
  const isMobile = useMediaQuery("(max-width: 640px)");

  // take TOP 3 buckets by reactions count, then sort by time
  const top3 = React.useMemo(() => {
    const picked = [...moments]
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)
      .sort((a, b) => a.bucketStartMs - b.bucketStartMs);

    return picked.map((m) => ({
      ...m,
      pct: durationMs > 0 ? clamp((m.bucketStartMs / durationMs) * 100, 0, 100) : 0,
    }));
  }, [moments, durationMs]);

  const dotSize = isMobile ? 18 : 25;
  const minGapPct = isMobile ? 8 : 4;

  const compact = React.useMemo(() => {
    if (top3.length <= 1) return top3;

    const out: typeof top3 = [];
    for (const m of top3) {
      const last = out[out.length - 1];
      if (!last) {
        out.push(m);
        continue;
      }

      if (m.pct - last.pct >= minGapPct) {
        out.push(m);
      } else {
        // too close: keep the stronger one
        if (m.count > last.count) out[out.length - 1] = m;
      }
    }

    return out;
  }, [top3, minGapPct]);

  return (
    <div className="mt-2 w-full min-w-0 min-[450px]:mt-3">
      <div className="bg-card/50 relative h-2 w-full max-w-full overflow-visible rounded-full">
        <div className="from-primary/20 to-accent/20 absolute inset-0 rounded-full bg-gradient-to-r" />

        {compact.map((m) => (
          <button
            key={m.bucketStartMs}
            type="button"
            onClick={() => onPlayMoment(m.bucketStartMs)}
            className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${m.pct}%` }}
            aria-label={`Play moment at ${formatDuration(m.bucketStartMs)}`}
            title={`${m.emojis?.[0] ?? "✨"} • ${formatDuration(m.bucketStartMs)} • ${m.count}`}
          >
            {/* dot */}
            <span
              className={cn(
                "flex items-center justify-center rounded-full border-2 shadow-lg backdrop-blur",
                "border-card/90 bg-accent/80",
                "group-hover:border-primary/60 group-hover:bg-secondary/80 group-hover:shadow-primary/25 transition-all duration-200",
              )}
              style={{ width: `${dotSize}px`, height: `${dotSize}px` }}
            >
              <span className="text-[12px] leading-none">
                {m.emojis?.[0] ?? "✨"}
              </span>
            </span>

            {/* tooltip */}
            <span
              className={cn(
                "pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 -translate-y-full",
                "scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100",
                "transition duration-150",
              )}
            >
              <span className="bg-card/95 border-border/60 inline-flex max-w-[240px] items-center gap-2 rounded-full border px-2 py-1 text-[11px] shadow-xl backdrop-blur">
                <span className="flex text-sm leading-none">
                  {(m.emojis ?? []).slice(0, 3).map((emoj, i) => (
                    <span key={i}>{emoj}</span>
                  ))}
                </span>
                <span className="text-muted-foreground">{m.count}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">
                  {formatDuration(m.bucketStartMs)}
                </span>
                <span className="bg-primary/15 inline-flex items-center justify-center rounded-md px-1.5 py-0.5">
                  <Play className="text-primary h-3 w-3" />
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="text-muted-foreground mt-2 flex justify-between text-[10px]">
        <span>0:00</span>
        <span>{formatDuration(durationMs)}</span>
      </div>
    </div>
  );
}

function ContribCard({
  title,
  items,
  resolveGuest,
}: {
  title: string;
  items: Array<{ guestId: string; count: number }>;
  resolveGuest?: (
    guestId: string,
  ) =>
    | { avatar?: string | null; nickname?: string | null; title?: string | null }
    | null
    | undefined;
}) {
  const top = items.slice(0, 3);

  return (
    <div className="border-border/60 bg-card/40 rounded-2xl border p-3 shadow-sm backdrop-blur-md">
      <div className="text-xs font-semibold">{title}</div>
      <div className="mt-2 space-y-2">
        {top.length === 0 ? (
          <div className="text-muted-foreground text-xs">—</div>
        ) : (
          top.map((x) => {
            const info = resolveGuest?.(x.guestId);
            const avatar = info?.avatar ?? "🎧";
            const isAvatarUrl =
              typeof avatar === "string" && /^https?:\/\//i.test(avatar);
            const nickname = info?.nickname ?? null;
            const title = info?.title ?? null;

            return (
              <div
                key={x.guestId}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  {/* avatar */}
                  <div className="bg-primary/10 border-primary/10 flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border text-sm">
                    {isAvatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={avatar}
                        alt={nickname ?? "Avatar"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span>{avatar}</span>
                    )}
                  </div>

                  {/* name */}
                  <div className="flex min-w-0 flex-col">
                    <div className="truncate text-xs font-medium">
                      {nickname ?? (
                        <span className="text-muted-foreground font-mono">
                          {x.guestId.slice(0, 6)}…{x.guestId.slice(-4)}
                        </span>
                      )}
                    </div>
                    {title ? (
                      <span className="text-muted-foreground truncate text-[10px] leading-none">
                        {title}
                      </span>
                    ) : (
                      <div className="text-muted-foreground truncate font-mono text-[10px]">
                        {x.guestId.slice(0, 6)}…{x.guestId.slice(-4)}
                      </div>
                    )}
                  </div>
                </div>

                {/* count */}
                <div className="text-xs font-semibold">{x.count}</div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function SkeletonList() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 1 }).map((_, i) => (
        <div
          key={i}
          className="border-border/60 bg-card/40 h-14 animate-pulse rounded-2xl border"
        />
      ))}
    </div>
  );
}

function formatDuration(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
