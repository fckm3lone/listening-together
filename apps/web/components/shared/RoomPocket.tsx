"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Copy, Check } from "lucide-react";

type Props = {
  roomCode: string;
  onLeave: () => void;
  onCopy?: () => void;
};

export function RoomPocket({ roomCode, onLeave, onCopy }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // close on outside click / esc
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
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
      className="pointer-events-none absolute top-full left-1/2 z-30 -translate-x-1/3 sm:hidden"
    >
      {/* TAB (торчит из хедера) */}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="border-border bg-card/80 hover:bg-card/80 pointer-events-auto relative flex w-30 items-center justify-center gap-2 rounded-b-2xl border-r border-b border-l py-px shadow-lg backdrop-blur-xl transition"
      >
        <ChevronDown
          className={`text-muted-foreground h-4 w-4 transition-transform duration-300 ${
            open ? "-rotate-180" : ""
          }`}
        />
      </button>

      {/* PANEL (выезжает вниз) */}
      <div
        className={`border-border bg-card/80 pointer-events-auto origin-top -translate-x-1/10 overflow-hidden rounded-2xl border shadow-xl backdrop-blur-xl transition-all duration-200 ${
          open ? "mt-2 h-full max-h-40 opacity-100" : "mt-1 max-h-0 opacity-0"
        }`}
      >
        <div className="bg-primary/10 border-primary/10 hover:shadow-primary/30 flex items-center gap-2 rounded-xl border px-2 py-1 opacity-100 transition-all duration-300 hover:opacity-100 hover:shadow-md/90">
          <p className="text-muted-foreground text-sm lg:text-xs">Room:</p>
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
        </div>
      </div>
    </div>
  );
}
