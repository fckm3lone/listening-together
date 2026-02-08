import type { RefObject } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Flame, Zap, Star, ThumbsUp, Music } from "lucide-react";
import { availableReactions } from "@/lib/constants";

interface ReactionsBarProps {
  onReact: (emoji: string, positionMs: number, originX?: number) => void;
  positionMs: number;
  originContainerRef?: RefObject<HTMLElement | null>;
  disabled?: boolean;
}

export function ReactionsBar({
  onReact,
  positionMs,
  originContainerRef,
  disabled,
}: ReactionsBarProps) {
  const handleReact = (emoji: string, originX?: number) => {
    if (disabled) return;

    onReact(emoji, positionMs, originX);
  };

  return (
    <div className="relative">
      <div className="border-border/50 bg-card/20 mx-auto flex w-fit items-center gap-2 rounded-full border p-2 shadow-lg backdrop-blur-md">
        {availableReactions.map((reaction, index) => (
          <motion.button
            key={reaction.emoji}
            onClick={(event) => {
              if (!originContainerRef?.current) {
                handleReact(reaction.emoji);
                return;
              }
              const buttonRect = event.currentTarget.getBoundingClientRect();
              const containerRect =
                originContainerRef.current.getBoundingClientRect();
              const originX =
                buttonRect.left + buttonRect.width / 2 - containerRect.left;
              handleReact(reaction.emoji, originX);
            }}
            className="group relative disabled:cursor-not-allowed disabled:opacity-50"
            whileHover={disabled ? undefined : { scale: 1.15 }}
            whileTap={disabled ? undefined : { scale: 0.9 }}
            disabled={disabled}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div
              className={`absolute inset-0 h-12 w-12 rounded-full bg-linear-to-br ${reaction.color} opacity-0 blur-xl transition-opacity group-hover:opacity-20`}
            />
            <div className="border-border/30 bg-card/50 group-hover:border-primary/40 group-hover:shadow-primary/20 relative flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-all group-hover:shadow-lg">
              <span className="text-xl">{reaction.emoji}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
