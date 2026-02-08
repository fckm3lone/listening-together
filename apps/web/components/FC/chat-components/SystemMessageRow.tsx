import { FC } from "react";
import { MemberMeta } from "./Chat";
import { availableReactions } from "@/lib/constants";
import { normalizeMeta } from "@/lib/normalizeMeta";
import GradientText from "@/components/decor/GradientText";

export const SystemMessageRow: FC<{
  msg: any;
  membersByGuestId: Record<string, MemberMeta>;

  isCurrentTrackMessage?: boolean;
}> = ({ msg, membersByGuestId, isCurrentTrackMessage }) => {
  const t = getMsgType(msg);
  const meta = (msg?.meta ?? {}) as any;
  const guestId = (msg?.guestId ?? "").toString();
  const member = guestId ? membersByGuestId[guestId] : undefined;
  const nick = member?.nickname ?? "Guest";
  const avatar = member?.avatar ?? "🎧";
  const time = (() => {
    const v = msg?.createdAt;
    if (!v) return "";
    const d = v instanceof Date ? v : new Date(v);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  })();

  function getMsgType(msg: any): string {
    // server: type (e.g. 'Member' | 'Reaction' | 'Track' | 'Join' | 'Leave')
    return (msg?.type ?? "Member").toString();
  }

  function getMsgText(msg: any): string {
    return (msg?.text ?? msg?.message ?? "").toString();
  }

  function systemBadgeClass(t: string) {
    switch (t) {
      case "Track":
        return isCurrentTrackMessage
          ? "bg-primary/12 border-primary/40 border"
          : "bg-secondary/35 border-border";
      case "Join":
        return "bg-green-400/20 border-green-400/30 text-green-400!";
      case "Leave":
        return "bg-red-500/15 border-red-400/30 text-red-500!";
      case "Reaction": {
        const emoji = normalizeMeta(meta)?.emoji ?? meta?.emoji;
        const reactionMeta = availableReactions.find((r) => r.emoji === emoji);

        // Force opacity on gradient stops: `from-red-500` -> `from-red-500/10`
        const gradient = (reactionMeta?.color ?? "")
          .split(/\s+/)
          .filter(Boolean)
          .map((cls) => {
            if (!/^(from|via|to)-/.test(cls)) return cls;
            const base = cls.split("/")[0];
            return `${base}/15`;
          })
          .join(" ");

        // Fallback if emoji not found
        return gradient
          ? `bg-linear-to-r ${gradient} text-primary-foreground`
          : `bg-linear-to-r from-primary/15 to-accent/15 text-primary-foreground `;
      }
      case "Create":
        return "bg-secondary/40 border-amber-400/25 text-primary-foreground!";
      default:
        return "bg-secondary/40 border-border";
    }
  }

  // You can customize per type here
  let content: React.ReactNode = null;

  if (t === "Join") {
    content = (
      <div className="flex items-center gap-1 py-1">
        {meta?.avatar &&
        meta?.avatar.startsWith &&
        meta?.avatar.startsWith("http") ? (
          <img
            src={meta?.avatar}
            alt={meta?.nickname}
            className="mr-1 h-5 w-5 rounded-full object-cover"
          />
        ) : (
          <div className="text-primary-foreground! font-medium">
            {meta?.nickname}
          </div>
        )}{" "}
        joined the room
      </div>
    );
  } else if (t === "Leave") {
    content = (
      <div className="flex items-center gap-1 py-1">
        {meta?.avatar &&
        meta?.avatar.startsWith &&
        meta?.avatar.startsWith("http") ? (
          <img
            src={meta?.avatar}
            alt={meta?.nickname}
            className="mr-1 h-5 w-5 rounded-full object-cover"
          />
        ) : (
          <div className="text-primary-foreground! font-medium">
            {meta?.nickname}
          </div>
        )}{" "}
        left the room
      </div>
    );
  } else if (t === "Reaction") {
    const emoji = meta?.emoji ?? "✨";
    content = (
      <span className="text-primary-foreground/90 flex items-center gap-1.25 py-0.5">
        <span className="text-primary-foreground! font-medium">
          {avatar && avatar.startsWith && avatar.startsWith("http") ? (
            <img
              src={avatar}
              alt={nick}
              className="h-5 w-5 rounded-full object-cover"
            />
          ) : (
            <div className="text-primary-foreground! font-medium">{nick}</div>
          )}
        </span>{" "}
        reacted <span className="text-primary-foreground! text-base">{emoji}</span>
      </span>
    );
  } else if (t === "Track") {
    const title = meta?.title ?? "unknown";
    const thumb = meta?.thumbnailUrl as string | undefined;

    content = (
      <div className="flex w-full min-w-0 items-center gap-2 rounded-xl py-2">
        {thumb ? (
          <img
            src={thumb}
            alt={title}
            className={`aspect-video h-9 shrink-0 object-cover ${isCurrentTrackMessage ? "rounded-xs" : "rounded-xs opacity-70"}`}
          />
        ) : (
          <div className="bg-muted aspect-video h-9 shrink-0 rounded-xs" />
        )}

        <div className="w-0 min-w-0 flex-1 text-left">
          <div
            className={`truncate text-xs font-medium ${isCurrentTrackMessage ? "text-foreground" : "text-muted-foreground"}`}
          >
            {title}
          </div>

          {isCurrentTrackMessage ? (
            <GradientText
              animationSpeed={4}
              colors={[
                "#a9b1be",
                "#ffffff",
                "#a9b1be",
                "#ffffff",
                "#a9b1be",
                "#ffffff",
                "#a9b1be",
                "#ffffff",
              ]}
              showBorder={false}
              yoyo={false}
              className="inline-block! bg-transparent!"
            >
              Is playing...
            </GradientText>
          ) : (
            <p className="text-muted-foreground/80 text-[11px]">track ended</p>
          )}
        </div>
      </div>
    );
  } else {
    // fallback
    content = <span className="text-xs">{getMsgText(msg)}</span>;
  }

  return (
    <div className="flex w-full flex-col items-center">
      {/* Tailwind JIT safelist for dynamic reaction gradient stop classes */}
      <div className="hidden from-blue-500/15 from-orange-500/15 from-purple-500/15 from-red-500/15 from-yellow-400/15 from-yellow-500/15 to-amber-500/15 to-cyan-500/15 to-orange-500/15 to-pink-500/15 to-red-500/15" />
      <div
        className={` ${systemBadgeClass(t)} ${t === "Track" && isCurrentTrackMessage ? "shadow-primary/20 text-foreground shadow-lg" : "text-muted-foreground shadow-sm"} ${t === "Track" ? "w-full max-w-[90%] overflow-hidden rounded-md" : "rounded-full"} flex min-h-6 items-center gap-1 px-2 text-xs backdrop-blur-md`}
      >
        {content}
      </div>
      {time ? (
        <span className="text-muted-foreground mt-1 text-[10px]">{time}</span>
      ) : null}
    </div>
  );
};
