"use client";
import { ProfileSettings } from "@/components/FC/ProfileSettings";
import { SearchDropdown } from "@/components/FC/SearchDropdown";
import { RecapModal } from "@/components/modals/RecapModal";
import { Container } from "@/components/shared/Container";
import { RoomPocket } from "@/components/shared/RoomPocket";
import { LeavePresenceDocument } from "@/graphql/generated";
import { useQueueActions } from "@/hooks/useQueueActions";
import { useRoomRecap } from "@/hooks/useRoomRecap";
import { useRoomSession } from "@/hooks/useRoomSession";

import { useProfileStore } from "@/stores/profile.store";
import { useRoomSessionStore } from "@/stores/roomSession.store";
import { useMutation } from "@apollo/client/react";
import { Headphones, LogOut, Sparkles } from "lucide-react";
import { FC, useCallback, useState } from "react";
import toast from "react-hot-toast";

interface HeaderProps {}

export const Header: FC<HeaderProps> = ({}) => {
  const nickname = useProfileStore((state) => state.nickname);
  const title = useProfileStore((state) => state.title);
  const avatar = useProfileStore((state) => state.avatar);
  const guestId = useProfileStore((state) => state.guestId);
  const roomCode = useRoomSessionStore((state) => state.roomCode);
  const { add, addLoading } = useQueueActions(roomCode ?? undefined);
  const [leavePresence] = useMutation(LeavePresenceDocument);
  const session = useRoomSession(roomCode ?? undefined);
  const membersByGuestId = session.membersByGuestId;

  const leaveRoom = useRoomSessionStore((state) => state.leaveRoom);
  const hydrated = useProfileStore((state) => state.hydrated);

  const [openRecap, setOpenRecap] = useState(false);
  const { loadRecap, recap, query, playMoment } = useRoomRecap(
    roomCode ?? undefined,
  );

  const resolveGuest = useCallback(
    (guestId: string) => {
      const m = membersByGuestId?.[guestId];
      return {
        id: guestId,
        avatar: m?.avatar ?? "🎧",
        nickname: m?.nickname ?? "Guest",
        title: m?.title ?? "listener",
      };
    },
    [membersByGuestId],
  );

  const onLeave = async () => {
    if (roomCode && guestId) {
      try {
        await leavePresence({
          variables: { input: { code: roomCode, guestId, nickname, title, avatar } },
        });
      } catch {}
    }
    leaveRoom();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roomCode?.toString() ?? "");
      toast.success("Code copied!");
    } catch {
      toast.error("Failed coping code");
    }
  };

  const handleOpenRecap = (v: boolean) => {
    setOpenRecap(v);
    if (v && roomCode) {
      loadRecap({
        variables: { code: roomCode, bestTracksLimit: 10, momentsPerTrack: 6 },
      });
    }
  };

  return (
    <header className="bg-card/80 border-border shadow-primary/10 sticky top-0 z-20 mb-10 flex h-[10vh] items-center border-b shadow-lg backdrop-blur-xl">
      <Container className="flex w-full items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="from-primary to-accent shadow-primary/15 flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br shadow-xl">
            <img
              src="/logo-white.svg"
              alt="Stereo Tunes Logo"
              className="bg-primary-foreground text-primary-foreground h-6 w-6 bg-clip-text"
            />
          </div>
          <div className="hidden lg:block">
            <h1 className="from-primary to-accent text-shadow-primary/10 bg-linear-to-r bg-clip-text text-xl font-semibold text-transparent text-shadow-md">
              Stereo Tunes
            </h1>
            <p className="text-muted-foreground text-shadow-primary/10 text-xs text-shadow-sm">
              Listening Together
            </p>
          </div>

          {/* TITLE ON MOBILE */}
          {!roomCode && (
            <div className="block lg:hidden">
              <h1 className="from-primary to-accent text-shadow-primary/10 bg-linear-to-r bg-clip-text text-xl font-semibold text-transparent text-shadow-md">
                Stereo Tunes
              </h1>
            </div>
          )}
        </div>
        {/* Search Bar */}
        {roomCode && (
          <div className="flex max-w-2xl flex-1 gap-4">
            <SearchDropdown onAddToQueue={add} addLoading={addLoading} />
          </div>
        )}

        {/* Profile */}
        <div className="flex shrink-0 items-center gap-4">
          {roomCode && (
            <div className="bg-primary/10 border-primary/10 hover:shadow-primary/30 hidden items-center gap-2 rounded-xl border px-2 py-1 opacity-50 transition-all duration-300 hover:opacity-100 hover:shadow-md/90 sm:flex">
              <p className="text-muted-foreground text-xs">Room:</p>
              <p
                className="text-primary text-shadow-accent/20 cursor-pointer font-mono text-sm font-semibold hover:text-shadow-xs active:text-[0.860rem] active:text-shadow-black"
                onClick={handleCopy}
              >
                {roomCode}
              </p>
              <button
                onClick={(e) => {
                  e.preventDefault;
                  onLeave();
                }}
              >
                <div className="hover:bg-primary/50 flex items-center justify-center rounded-sm p-1 duration-300">
                  <LogOut className="h-4 w-4 text-white" />
                </div>
              </button>
              <button onClick={() => handleOpenRecap(true)}>
                <div className="hover:bg-primary/50 flex items-center justify-center rounded-sm p-1 duration-300">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
              </button>

              <RecapModal
                open={openRecap}
                onOpenChange={handleOpenRecap}
                recap={recap}
                loading={query.loading}
                onPlayMoment={playMoment}
                onRefetch={async () => await query.refetch()}
                resolveGuest={resolveGuest}
              />
            </div>
          )}

          <div className="hidden items-center gap-2 lg:flex">
            <div className="text-right">
              <p className="text-sm font-medium">{hydrated ? nickname : ""}</p>
              <p className="text-muted-foreground text-xs">
                {hydrated ? title : ""}
              </p>
            </div>
          </div>
          <ProfileSettings code={roomCode} />
        </div>
      </Container>
      {roomCode && (
        <RoomPocket
          roomCode={roomCode}
          onLeave={onLeave}
          open={openRecap}
          onOpenChange={handleOpenRecap}
          recap={recap}
          loading={query.loading}
          onPlayMoment={playMoment}
          onRefetch={async () => await query.refetch()}
          resolveGuest={resolveGuest}
        />
      )}
    </header>
  );
};
