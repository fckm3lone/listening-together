import { Chat } from "@/components/FC/Chat";
import { Container } from "@/components/shared/Container";
import { TrackQueue } from "@/components/FC/TrackQueue";
import { YoutubePlayer } from "@/components/FC/YoutubePlayer";
import { usePresenceHeartbeat } from "@/hooks/usePresenceHeartbeat";
import { useQueueActions } from "@/hooks/useQueueActions";
import { useRoomChat } from "@/hooks/useRoomChat";
import { useRoomPlaybackController } from "@/hooks/useRoomPlaybackController";
import { useRoomSession } from "@/hooks/useRoomSession";
import { useProfileStore } from "@/stores/profile.store";
import { FC, useEffect } from "react";
import { useYoutubeAvailable } from "@/hooks/useYoutubeAvailable";
import { YoutubeBlockedOverlay } from "@/components/FC/YoutubeBlockedOverlay";
import { PlayeremptyState } from "@/components/FC/PlayeremptyState";

interface RoomRootProps {
  code: string;
}

export const RoomRoot: FC<RoomRootProps> = ({ code }) => {
  const { query, roomState, membersByGuestId } = useRoomSession(code);
  const guestId = useProfileStore((state) => state.guestId);
  const { onSend, loadOlder, loadingOlder, hasMore } = useRoomChat(code);
  usePresenceHeartbeat(code);

  const { playback } = roomState ?? {};
  const trackId = playback?.trackId ?? null;
  const yt = useYoutubeAvailable(trackId);
  const pc = useRoomPlaybackController(code, playback, membersByGuestId);

  if (query.loading && !query.data)
    return <div className="m-auto items-center self-center">Loading...</div>;

  return (
    <Container className="grid w-full grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(340px,1fr)] lg:grid-rows-[auto_auto] xl:gap-10">
      <div className="shadow-primary/40 border-border h-content aspect-video w-full rounded-2xl border bg-gray-950/60 p-5 shadow-lg backdrop-blur-xl lg:p-6">
        {!trackId ? (
          <PlayeremptyState />
        ) : yt.available === false ? (
          <YoutubeBlockedOverlay
            checking={yt.checking}
            onRetry={yt.retry}
            onReload={() => window.location.reload()}
          />
        ) : (
          <YoutubePlayer
            playback={pc.playback}
            isHost={pc.isHost}
            onPlay={pc.play}
            onPause={pc.pause}
            onSeek={pc.seek}
            onHeartbeat={(posMs) => pc.playbackHeartbeat(posMs)}
            onEnded={(trackId) => pc.reportTrackEnded(trackId)}
          />
        )}
      </div>
      <div className="shadow-primary/60 border-border sticky h-full max-h-[60vh] min-h-[50vh] w-full rounded-2xl border bg-gray-950/60 p-6 shadow-lg backdrop-blur-xl lg:row-span-2 lg:max-h-[85vh]">
        <Chat
          membersByGuestId={membersByGuestId}
          presence={roomState?.presence}
          onSend={onSend}
          onLoadOlder={loadOlder}
          loadingOlder={loadingOlder}
          hasMore={hasMore}
        />
      </div>
      <div className="shadow-primary/40 border-border h-full w-full rounded-2xl border bg-gray-950/60 p-6 shadow-lg backdrop-blur-xl lg:order-last">
        <TrackQueue
          code={code}
          queue={roomState?.room?.queue ?? []}
          membersByGuestId={membersByGuestId}
          playbackTrackId={roomState?.playback?.trackId}
        />
      </div>
    </Container>
  );
};
