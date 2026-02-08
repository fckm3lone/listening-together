"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Copy, Check, Sparkles } from "lucide-react";
import { RecapModal } from "../modals/RecapModal";
import { RoomRecapQuery } from "@/graphql/generated";

type Recap = NonNullable<RoomRecapQuery["roomRecap"]>;

type Props = {
  roomCode: string;
  onLeave: () => void;
  onCopy?: () => void;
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

export function RoomPocket({
  roomCode,
  onLeave,
  onCopy,
  open,
  onOpenChange,
  recap,
  loading,
  onPlayMoment,
  onRefetch,
  resolveGuest,
}: Props) {
  const [openPocket, setOpenPocket] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // close on outside click / esc
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setOpenPocket(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPocket(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      onCopy?.();
      setTimeout(() => setCopied(false), 900);
    } catch {}
  };

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute top-full left-1/2 z-30 -translate-x-1/4 sm:hidden"
    >
      {/* TAB (торчит из хедера) */}
      <button
        type="button"
        onClick={() => setOpenPocket((v) => !v)}
        className="border-border bg-card/80 hover:bg-card/80 pointer-events-auto relative flex w-30 items-center justify-center gap-2 rounded-b-2xl border-r border-b border-l py-px shadow-lg backdrop-blur-xl transition"
      >
        <ChevronDown
          className={`text-muted-foreground h-4 w-4 transition-transform duration-300 ${
            openPocket ? "-rotate-180" : ""
          }`}
        />
      </button>

      {/* PANEL (выезжает вниз) */}
      <div
        className={`border-border bg-card/80 pointer-events-auto origin-top -translate-x-1/4 overflow-hidden rounded-2xl border shadow-xl backdrop-blur-xl transition-all duration-200 ${
          openPocket ? "mt-2 h-full max-h-50 opacity-100" : "mt-1 max-h-0 opacity-0"
        }`}
      >
        <div className="bg-primary/10 border-primary/10 shadow-primary/30 flex items-center gap-2 rounded-xl border px-2 py-1 opacity-100 transition-all duration-300 hover:shadow-md/90">
          <p className="text-muted-foreground text-lg lg:text-sm">Room:</p>
          <p
            className="text-primary text-shadow-accent/20 cursor-pointer font-mono text-xl font-semibold hover:text-shadow-xs active:text-[1.2rem] active:text-shadow-black"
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
              <LogOut className="h-7 w-7 text-white" />
            </div>
          </button>

          <button onClick={() => onOpenChange(true)}>
            <div className="hover:bg-primary/50 flex items-center justify-center rounded-sm p-1 duration-300">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
          </button>

          <RecapModal
            open={open}
            onOpenChange={onOpenChange}
            recap={recap}
            loading={loading}
            onPlayMoment={onPlayMoment}
            onRefetch={onRefetch}
            resolveGuest={resolveGuest}
          />
        </div>
      </div>
    </div>
  );
}
