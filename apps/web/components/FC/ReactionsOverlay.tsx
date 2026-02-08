// components/ReactionsOverlay.tsx
"use client";

import { AnimatePresence, motion } from "motion/react";
import { availableReactions } from "@/lib/constants";

export type FloatingReaction = { id: string; emoji: string; x: number };

// Match the gradients you use in the reactions bar (single source of truth)
const REACTION_GLOWS_BY_EMOJI = new Map(
  availableReactions.map((r) => [r.emoji, r.color] as const),
);

function glowClassFor(emoji: string) {
  return REACTION_GLOWS_BY_EMOJI.get(emoji) ?? "from-primary to-accent";
}

export function ReactionsOverlay({ items }: { items: FloatingReaction[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-visible">
      <AnimatePresence>
        {items.map((reaction) => {
          const glow = glowClassFor(reaction.emoji);
          return (
            <motion.div
              key={reaction.id}
              initial={{ y: 0, x: 0, scale: 0.5, opacity: 0 }}
              animate={{
                y: -260, // выше, чтобы было заметно на всем плеере
                x: 0,
                scale: [0.5, 1.45, 1.15],
                opacity: [0, 1, 1, 0],
                rotate: [0, -10, 10, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: [0.1, 0.6, 0.58, 1] }}
              className="absolute bottom-10 -translate-x-1/2"
              style={{ left: reaction.x, transformOrigin: "center" }}
            >
              {/* Glow */}
              <div
                className={`absolute top-1/2 left-1/2 h-18 w-18 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br ${glow} opacity-25 blur-2xl`}
              />
              <div
                className={`absolute top-1/2 left-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br ${glow} opacity-15 blur-3xl`}
              />

              {/* Emoji */}
              <div className="relative text-6xl drop-shadow-xl">
                {reaction.emoji}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
