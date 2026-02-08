"use client";

import { FC, useMemo, useState } from "react";

import { useProfileStore } from "@/stores/profile.store";
import { useRoomSessionStore } from "@/stores/roomSession.store";
import { useMutation } from "@apollo/client/react";
import {
  CreateRoomDocument,
  CreateRoomMutation,
  CreateRoomMutationVariables,
  JoinRoomDocument,
  JoinRoomMutation,
  JoinRoomMutationVariables,
} from "@/graphql/generated";
import {
  extractJoinErrorCode,
  extractJoinErrorMessage,
} from "@/lib/room-session/room-errors";
import toast from "react-hot-toast";
import { motion } from "motion/react";

import {
  ArrowRight,
  AudioLines,
  ExternalLink,
  Flame,
  Headphones,
  HeadphonesIcon,
  MessageCircleMore,
  Plus,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import GradientText from "@/components/decor/GradientText";
import SpotlightCard from "@/components/decor/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { UpdateModal } from "@/components/modals/UpdateModal";

function normalizeCode(v: string) {
  return v.trim().toUpperCase();
}

export const RoomStart: FC = () => {
  const [codeInput, setCodeInput] = useState("");

  const hydrated = useRoomSessionStore((s) => s.hydrated);
  const lastError = useRoomSessionStore((s) => s.lastError);
  const setError = useRoomSessionStore((s) => s.setError);
  const setRoomCode = useRoomSessionStore((s) => s.setRoomCode);
  const clearError = useRoomSessionStore((s) => s.clearError);

  const ensureGuestId = useProfileStore((s) => s.ensureGuestId);
  const guestId = useProfileStore((s) => s.guestId);
  const nickname = useProfileStore((s) => s.nickname);
  const avatar = useProfileStore((s) => s.avatar);
  const title = useProfileStore((s) => s.title);

  const [showJoinInput, setShowJoinInput] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);

  const [createRoom, createState] = useMutation<
    CreateRoomMutation,
    CreateRoomMutationVariables
  >(CreateRoomDocument);
  const [joinRoom, joinState] = useMutation<
    JoinRoomMutation,
    JoinRoomMutationVariables
  >(JoinRoomDocument);

  const canJoin = useMemo(() => normalizeCode(codeInput).length == 6, [codeInput]);

  const onCreate = async () => {
    clearError();
    ensureGuestId();

    const createPromise = (async () => {
      const res = await createRoom({
        variables: { input: { guestId, nickname, avatar, title } },
      });

      const code = res.data?.createRoom?.code;
      if (!code) throw new Error();

      // для WS connectionParams (presence/connect)
      localStorage.setItem("roomCode", code);
      setRoomCode(code);

      return code;
    })();

    toast.promise(createPromise, {
      loading: "Creating room...",
      success: "Succeed created",
      error: "Failed creating",
    });
  };

  const onJoin = async () => {
    ensureGuestId();

    const code = normalizeCode(codeInput);
    if (!code) return;

    const joinPromise = (async () => {
      await joinRoom({
        variables: {
          input: { code, guestId, nickname, avatar, title },
        },
      });

      // только если join успешный:
      localStorage.setItem("roomCode", code);
      setRoomCode(code);

      return code; // чтобы можно было показать в success
    })();

    toast.promise(joinPromise, {
      loading: "Joining room...",
      success: (code) => `Joined: ${code}`,
      error: (e) => {
        // тут же ловим и прокидываем ошибку в твой store
        setError({
          code: extractJoinErrorCode(e),
          message: extractJoinErrorMessage(e),
        });
        return extractJoinErrorMessage(e);
      },
    });
  };
  // пока стор не гидратился — лучше не показывать ошибку/код (чтобы не мигало)
  if (!hydrated) return null;

  return (
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-2xl text-center"
      >
        {/* Logo and Title */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex justify-center"
        >
          <div className="from-primary to-accent shadow-primary/30 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br shadow-2xl">
            <img
              src="/logo-white.svg"
              alt="Stereo Tunes Logo"
              className="bg-primary-foreground text-primary-foreground h-14 w-14 bg-clip-text"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="from-primary to-accent text-shadow-2 mb-4 bg-gradient-to-r bg-clip-text font-bold text-transparent"
        >
          <GradientText
            colors={["#5227FF", "#7552db", "#B19EEF"]}
            animationSpeed={8}
            showBorder={false}
            className="text-5xl font-bold sm:text-7xl"
          >
            Stereo Tunes
          </GradientText>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-muted-foreground mb-12 text-xl"
        >
          <GradientText
            colors={["#88909c", "#ffffff"]}
            animationSpeed={8}
            showBorder={false}
            className="text-base font-bold sm:text-xl"
          >
            Listen to Music Together in Perfect Sync
          </GradientText>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="space-y-4"
        >
          {!showJoinInput ? (
            <div className="h-fit space-y-4">
              <Button
                size="lg"
                onClick={onCreate}
                disabled={createState.loading}
                className="from-primary to-accent hover:from-primary/80 hover:to-accent/80 shadow-primary/30 h-14.25 w-full max-w-sm origin-center transform-gpu cursor-pointer bg-linear-to-r text-lg shadow-lg transition-colors transition-transform duration-300 hover:scale-105"
              >
                <Plus className="mr-2 h-6 w-6" />
                {createState.loading ? "Creating..." : "Create Room"}
              </Button>

              <Button
                size="lg"
                variant="default"
                onClick={() => setShowJoinInput(true)}
                className="shadow-primary/10 border-border hover:border-primary/80 bg-card/30 hover:shadow-primary/20 hover:bg-primary/30 hover:text-primary-foreground text-primary-foreground/80transition-all h-14.25 w-full max-w-sm origin-center transform-gpu cursor-pointer border text-lg duration-300 hover:scale-105"
              >
                <ArrowRight className="mr-2 h-6 w-6" />
                Join Room
              </Button>

              <UpdateModal isOpen={updateOpen} setIsOpen={setUpdateOpen} />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 200 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-card/40 border-border shadow-primary/10 mx-auto max-w-xs rounded-2xl border p-5 shadow-2xl backdrop-blur-xl"
            >
              <div className="space-y-3">
                <Input
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  maxLength={6}
                  placeholder="ROOM CODE"
                  className="h-10 text-center font-mono text-lg tracking-wider uppercase"
                  autoFocus
                />
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowJoinInput(false);
                      setRoomCode("");
                    }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={onJoin}
                    disabled={!canJoin}
                    className="from-primary to-accent hover:from-primary/80 hover:to-accent/80 flex-1 bg-linear-to-r transition-colors transition-opacity transition-transform duration-300 hover:opacity-80 active:scale-95"
                  >
                    Join
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
          <div
            onClick={() => {
              setUpdateOpen(true);
            }}
            className="hover:text-primary-foreground text-primary-foreground/80 shadow-primary/10 border-border hover:border-primary/80 bg-card/30 hover:shadow-primary/20 hover:bg-primary/30 r mx-auto mt-2 flex max-w-fit cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2 text-sm shadow-lg transition-all duration-200 hover:scale-102"
          >
            <p>Realise notes 08.02.2026</p>
            <ExternalLink className="h-4 w-4" />
          </div>
          {lastError && (
            <div className="mx-auto mt-4 flex w-fit flex-col items-center rounded-lg border border-red-500/40 bg-red-500/10 p-2 text-sm">
              <p className="text-primary-foreground leading-none opacity-80">
                {lastError.message}
              </p>
            </div>
          )}

          {createState.error && (
            <p className="mt-3 text-sm text-red-400">{createState.error.message}</p>
          )}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mx-auto mt-10 grid max-w-4xl auto-rows-fr grid-cols-1 items-stretch justify-items-stretch gap-3 min-[400px]:grid-cols-6 sm:gap-6"
        >
          <SpotlightCard
            className="shadow-primary/20 flex h-full w-full flex-col items-center gap-3 rounded-xl border px-3 py-5 shadow-2xl backdrop-blur-sm min-[400px]:col-span-2 min-[510px]:px-5 sm:gap-4 sm:py-10"
            spotlightColor="rgba(205, 205, 252, 0.4)"
          >
            <AudioLines className="text-primary/90 h-10 w-10" />
            <h3 className="font-semibold">Sync Playback</h3>
            <p className="text-muted-foreground text-sm">
              Everyone hears the same at the same time
            </p>
          </SpotlightCard>
          <SpotlightCard
            className="shadow-primary/20 flex h-full w-full flex-col items-center gap-3 rounded-xl border p-6 px-3 py-5 shadow-2xl backdrop-blur-sm min-[400px]:col-span-2 min-[510px]:px-5 sm:gap-4 sm:py-10"
            spotlightColor="rgba(205, 205, 252, 0.4)"
          >
            <MessageCircleMore className="text-primary/80 h-10 w-10" />
            <h3 className="font-semibold">Chat</h3>
            <p className="text-muted-foreground text-sm">
              Share your thoughts and reactions instantly
            </p>
          </SpotlightCard>
          <SpotlightCard
            className="shadow-primary/20 flex h-full w-full flex-col items-center gap-3 rounded-xl border p-6 px-3 py-5 shadow-2xl backdrop-blur-sm min-[400px]:col-span-2 min-[510px]:px-5 sm:gap-4 sm:py-10"
            spotlightColor="rgba(220, 220, 220, 0.4)"
          >
            <HeadphonesIcon className="text-primary/80 h-10 w-10" />
            <h3 className="font-semibold">Shared Queue</h3>
            <p className="text-muted-foreground text-sm">
              Add tracks and build playlists together
            </p>
          </SpotlightCard>
          <SpotlightCard
            className="shadow-primary/20 flex h-full w-full flex-col items-center gap-3 rounded-xl border p-6 px-3 py-5 shadow-2xl backdrop-blur-sm min-[400px]:col-span-2 min-[400px]:col-start-2 min-[510px]:px-5 sm:gap-4 sm:py-10"
            spotlightColor="rgba(220, 220, 220, 0.4)"
          >
            <Flame className="text-primary/80 h-10 w-10" />
            <h3 className="font-semibold">Reactions</h3>
            <p className="text-muted-foreground text-sm">
              Drop reactions in sync — save best moments
            </p>
            <Badge className="text-primary bg-primary/20">New</Badge>
          </SpotlightCard>
          <SpotlightCard
            className="shadow-primary/20 flex h-full w-full flex-col items-center gap-3 rounded-xl border p-6 px-3 py-5 shadow-2xl backdrop-blur-sm min-[400px]:col-span-2 min-[510px]:px-5 sm:gap-4 sm:py-10"
            spotlightColor="rgba(220, 220, 220, 0.4)"
          >
            <Sparkles className="text-primary/80 h-10 w-10" />
            <h3 className="font-semibold">Highlights</h3>
            <p className="text-muted-foreground text-sm">
              Room highlights: top tracks, moments, heroes
            </p>
            <Badge className="text-primary bg-primary/20">New</Badge>
          </SpotlightCard>
        </motion.div>
      </motion.div>
    </div>
  );
};
