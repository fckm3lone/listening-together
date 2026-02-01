"use client";

import { FC, useEffect, useMemo, useRef, useState } from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Music, Play, StepForward, X } from "lucide-react";
import { Button } from "../ui/button";
import { useQueueActions } from "@/hooks/useQueueActions";
import { useProfileStore } from "@/stores/profile.store";
import type { RoomStateQuery } from "@/graphql/generated";
import Wave from "react-wavify";
import toast from "react-hot-toast";

type RoomGql = NonNullable<RoomStateQuery["roomState"]["room"]>;
export type MembersByGuestId = Record<string, RoomGql["members"][number]>;

export interface TrackQueueProps {
  code: string;
  queue: NonNullable<RoomGql["queue"]>;
  membersByGuestId?: MembersByGuestId;
  playbackTrackId?: string | null;
}

export const TrackQueue: FC<TrackQueueProps> = ({
  code,
  queue,
  membersByGuestId = {},
  playbackTrackId,
}) => {
  const guestId = useProfileStore((s) => s.guestId);
  const { remove, removeLoading, playNext, playTrack, playTrackLoading, nextState } =
    useQueueActions(code);
  const lastPlayNextRef = useRef(0);
  const [nowPlayingVideo, setNowPlayingVideo] = useState<{
    id: string;
    title: string;
    channelTitle: string;
    thumbnailUrl?: string | null;
    durationSec?: number | null;
  } | null>(null);

  const isHost = !!guestId && membersByGuestId?.[guestId]?.role === "host";

  const lastVideoByIdRef = useRef<
    Map<
      string,
      {
        youtubeVideo: (typeof queue)[number]["youtubeVideo"];
        addedByGuestId: string;
      }
    >
  >(new Map());
  const storageKey = "ltg:videoCache";

  const displayQueue = useMemo(() => {
    // keep last known video info for items that might leave the queue
    for (const item of queue) {
      const vid = item.youtubeVideo;
      if (vid?.id) {
        lastVideoByIdRef.current.set(vid.id, {
          youtubeVideo: vid,
          addedByGuestId: item.addedByGuestId,
        });
      }
    }

    if (!playbackTrackId) return queue;

    const inQueue = queue.some(
      (q) => q.youtubeVideo?.id === playbackTrackId || q.trackId === playbackTrackId,
    );
    if (inQueue) return queue;

    const cached = lastVideoByIdRef.current.get(playbackTrackId);
    const fallbackVideo = cached?.youtubeVideo ?? nowPlayingVideo;
    const nowItem = cached
      ? {
          id: `__now__${playbackTrackId}`,
          trackId: playbackTrackId,
          order: -1,
          addedByGuestId: cached.addedByGuestId,
          youtubeVideo: cached.youtubeVideo,
          __nowPlaying: true,
        }
      : {
          id: `__now__${playbackTrackId}`,
          trackId: playbackTrackId,
          order: -1,
          addedByGuestId: "",
          youtubeVideo: fallbackVideo ?? null,
          __nowPlaying: true,
        };

    return [nowItem as any, ...queue];
  }, [queue, playbackTrackId, nowPlayingVideo]);

  const currentIndex = useMemo(() => {
    if (!playbackTrackId) return -1;
    return displayQueue.findIndex(
      (q: any) =>
        q.youtubeVideo?.id === playbackTrackId || q.trackId === playbackTrackId,
    );
  }, [displayQueue, playbackTrackId]);

  const handlePlayNext = async () => {
    const now = Date.now();
    if (now - lastPlayNextRef.current < 300) return; // анти-даблклик
    lastPlayNextRef.current = now;

    if (!isHost) {
      toast.error("Only host can peek next track");
      return;
    }
    await playNext();
  };

  const onRemove = async (queueItemId: string) => {
    await remove(queueItemId);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Record<
        string,
        { youtubeVideo: any; addedByGuestId: string }
      >;
      for (const [id, entry] of Object.entries(parsed)) {
        lastVideoByIdRef.current.set(id, entry);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const entries = Array.from(lastVideoByIdRef.current.entries()).slice(-50);
      const obj = Object.fromEntries(entries);
      localStorage.setItem(storageKey, JSON.stringify(obj));
    } catch {}
  }, [queue]);

  useEffect(() => {
    if (!playbackTrackId) {
      setNowPlayingVideo(null);
      return;
    }
    const inQueue = queue.some(
      (q) => q.youtubeVideo?.id === playbackTrackId || q.trackId === playbackTrackId,
    );
    if (inQueue) {
      setNowPlayingVideo(null);
      return;
    }
    if (nowPlayingVideo?.id === playbackTrackId) return;

    const cached = lastVideoByIdRef.current.get(playbackTrackId);
    if (cached?.youtubeVideo) {
      setNowPlayingVideo(cached.youtubeVideo as any);
      return;
    }
  }, [playbackTrackId, queue, nowPlayingVideo?.id]);

  return (
    <div className="flex h-full flex-col">
      <div className="border-border mb-4 flex items-center gap-2 border-b pb-4">
        <Music className="text-primary h-5 w-5" />
        <h3 className="text-lg font-medium">Queue</h3>
        <span className="text-muted-foreground text-sm">({queue.length})</span>
        <Button
          variant="default"
          size="icon-sm"
          className="active:bg-primary/20 bg-transparent"
          onClick={handlePlayNext}
          title="Play next"
        >
          <StepForward />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="w-full space-y-2">
          {displayQueue.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Music className="text-muted-foreground/50 mb-3 h-12 w-12" />
              <p className="text-muted-foreground">Queue is empty</p>
              <p className="text-muted-foreground/70 mt-1 text-sm">
                Search and add tracks to get started
              </p>
            </div>
          ) : (
            displayQueue.map((item: any, index) => {
              const v = item.youtubeVideo;
              const addedBy = membersByGuestId?.[item.addedByGuestId];
              const canRemove =
                !!guestId && !item.__nowPlaying && item.addedByGuestId === guestId;
              const canPlay =
                !!guestId && !item.__nowPlaying && index !== currentIndex && isHost;

              return (
                <div
                  key={item.id}
                  className={`group flex w-full items-center gap-3 rounded-lg border p-3 transition-all ${
                    index === currentIndex
                      ? "bg-primary/10 border-primary shadow-primary/20 max-w-full shadow-md"
                      : "bg-primary/5 border-border hover:bg-primary/20 transition-all duration-200"
                  }`}
                >
                  <div className="relative">
                    {v?.thumbnailUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={v.thumbnailUrl}
                        alt={v.title}
                        className="h-16 w-24 rounded-md object-cover"
                      />
                    ) : (
                      <div className="bg-muted h-12 w-16 rounded-lg" />
                    )}

                    {index === currentIndex && (
                      <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/80">
                        <Music className="text-primary h-6 w-6 animate-pulse" />
                      </div>
                    )}
                  </div>

                  <div className="w-0 min-w-0 flex-1">
                    <p className="w-full truncate text-sm font-medium">
                      {v?.title ?? item.trackId}
                    </p>
                    <p className="text-muted-foreground w-full truncate text-xs">
                      {v?.channelTitle ?? ""}
                    </p>

                    <div className="mt-1 flex items-center gap-2">
                      <div className="shrink-0">
                        {addedBy?.avatar &&
                        addedBy.avatar.startsWith &&
                        addedBy.avatar.startsWith("http") ? (
                          <img
                            src={addedBy.avatar}
                            alt={addedBy.nickname}
                            className="h-5 w-5 rounded-full object-cover"
                          />
                        ) : (
                          <div className="bg-secondary flex h-5 w-5 items-center justify-center rounded-full text-xl">
                            {addedBy?.avatar}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col">
                        {addedBy?.nickname && (
                          <p className="text-muted-foreground text-xs leading-none">
                            added by{" "}
                            <span className="text-primary-foreground">
                              {addedBy.nickname}
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center">
                    {canPlay && (
                      <Button
                        size="icon-sm"
                        variant="default"
                        disabled={playTrackLoading}
                        onClick={() => {
                          if (!isHost) {
                            toast.error("Only host can peek next track");
                            return;
                          }
                          playTrack(item.trackId, item.id);
                        }}
                        className="active:bg-primary/20 group-hover: bg-transparent transition-all duration-200 group-hover:opacity-100 group-hover:disabled:opacity-100 xl:opacity-0 xl:disabled:opacity-0"
                        aria-label="Play this track"
                        title="Play"
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    )}

                    {canRemove && (
                      <Button
                        size="icon-sm"
                        variant="default"
                        disabled={removeLoading}
                        onClick={() => onRemove(item.id)}
                        className="active:bg-primary/20 bg-transparent transition-all duration-200 group-hover:opacity-100 group-hover:disabled:opacity-100 xl:opacity-0 xl:disabled:opacity-0"
                        aria-label="Remove from queue"
                        title="Remove"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
