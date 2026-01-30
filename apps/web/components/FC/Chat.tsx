"use client";
import React, { FC, useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { MessageCircleMoreIcon, Send, Smile } from "lucide-react";
import { Input } from "../ui/input";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { useChatStore } from "@/stores/chat.store";
import { useProfileStore } from "@/stores/profile.store";

// Common emojis for quick access
const QUICK_EMOJIS = [
  "😀",
  "😂",
  "🤣",
  "😊",
  "😍",
  "🥰",
  "😎",
  "🤔",
  "👍",
  "👎",
  "🙌",
  "👏",
  "🔥",
  "💯",
  "❤️",
  "💜",
  "🎵",
  "🎶",
  "🎧",
  "🎤",
  "🎸",
  "🎹",
  "🥁",
  "🎺",
];

export type MemberMeta = {
  guestId: string;
  nickname: string;
  role: string;
  avatar?: string | null;
  title?: string | null;
};

type PresenceMeta =
  | {
      code: string;
      onlineGuestIds: string[];
    }
  | undefined;

interface ChatProps {
  membersByGuestId?: Record<string, MemberMeta>;
  onSend?: (text: string, tempId: string) => Promise<void> | void;
  onLoadOlder?: () => Promise<void> | void;
  presence: PresenceMeta;
  loadingOlder?: boolean;
  hasMore?: boolean;
}

export const Chat: FC<ChatProps> = ({
  membersByGuestId = {},
  onSend,
  onLoadOlder,
  presence,
  loadingOlder = false,
  hasMore = true,
}) => {
  const {
    messages,
    draftMessage,
    showEmojiPicker,
    setDraftMessage,
    setShowEmojiPicker,
    appendEmoji,
    sendMessageLocal,
  } = useChatStore();
  const { guestId, nickname, title, avatar, customAvatar, useCustomAvatar } =
    useProfileStore();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const lastSendRef = useRef(0);

  const shouldStickToBottomRef = useRef(true);
  const didInitialScrollRef = useRef(false);

  useEffect(() => {
    const viewport = scrollAreaRef.current?.querySelector<HTMLDivElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    if (!viewport) return;

    const onScroll = () => {
      const distanceFromBottom =
        viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight;
      shouldStickToBottomRef.current = distanceFromBottom < 120;
    };

    viewport.addEventListener("scroll", onScroll);
    // initialize
    onScroll();
    return () => viewport.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const viewport = scrollAreaRef.current?.querySelector<HTMLDivElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    if (!viewport) return;

    // On first load (e.g., page refresh), force-scroll to the very bottom.
    if (!didInitialScrollRef.current && messages.length > 0) {
      didInitialScrollRef.current = true;
      requestAnimationFrame(() => {
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: "auto" });
      });
      return;
    }

    // After initial load, only auto-scroll if the user is already near the bottom.
    if (!shouldStickToBottomRef.current) return;

    requestAnimationFrame(() => {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
    });
  }, [messages.length]);

  useEffect(() => {
    if (messages.length === 0) {
      didInitialScrollRef.current = false;
    }
  }, [messages.length]);

  const loadingOlderRef = useRef(false);

  useEffect(() => {
    const viewport = scrollAreaRef.current?.querySelector<HTMLDivElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    if (!viewport) return;

    const tryLoadOlder = async () => {
      if (!onLoadOlder) return;
      if (loadingOlderRef.current) return;
      if (!hasMore) return;

      loadingOlderRef.current = true;
      const prevHeight = viewport.scrollHeight;
      const prevTop = viewport.scrollTop;

      try {
        const r = onLoadOlder();
        if (r && typeof (r as any).then === "function") {
          await (r as any);
        }
      } finally {
        requestAnimationFrame(() => {
          const newHeight = viewport.scrollHeight;
          viewport.scrollTop = prevTop + (newHeight - prevHeight);
          loadingOlderRef.current = false;
        });
      }
    };

    const onScroll = () => {
      if (viewport.scrollTop < 60) {
        void tryLoadOlder();
      }
    };

    viewport.addEventListener("scroll", onScroll);
    return () => viewport.removeEventListener("scroll", onScroll);
  }, [onLoadOlder, hasMore]);

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target as Node)
      ) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showEmojiPicker]);

  const handleSend = () => {
    const now = Date.now();
    if (now - lastSendRef.current < 300) return; // анти-даблклик
    lastSendRef.current = now;

    const text = draftMessage.trim();
    if (!text) return;
    const tempId = sendMessageLocal();
    if (!tempId) return;
    const r = onSend?.(text, tempId);
    if (r && typeof (r as any).catch === "function") (r as any).catch(() => {});
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEmojiClick = (emoji: string) => {
    appendEmoji(emoji);
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="border-border mb-4 flex items-center justify-between gap-2 border-b pb-4">
        <div className="flex items-center gap-2">
          <MessageCircleMoreIcon className="text-primary h-5 w-5" />
          <h3 className="text-lg font-medium">Chat</h3>
          <span className="text-muted-foreground text-sm">({messages.length})</span>
        </div>
        {presence?.onlineGuestIds.length !== 0 && (
          <div className="flex items-center gap-2">
            <div className="h-[0.55rem] w-[0.55rem] rounded-full bg-green-400 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
            <span className="text-sm">{presence?.onlineGuestIds.length}</span>
          </div>
        )}
      </div>

      <ScrollArea ref={scrollAreaRef} className="max-h-[75%] flex-1">
        <div className="space-y-4">
          {!hasMore && messages.length > 0 && (
            <div className="text-muted-foreground text-center text-xs">
              Chat started!
            </div>
          )}
          {messages.map((msg) => {
            const isSelf = msg.guestId === guestId;
            const member = membersByGuestId[msg.guestId];
            const isHost = member?.role === "host";
            const displayName = member?.nickname ?? (isSelf ? nickname : "Guest");
            const displayTitle =
              member?.title ?? member?.role ?? (isSelf ? title : "listener");
            const fallbackAvatar =
              isSelf && useCustomAvatar && customAvatar
                ? customAvatar
                : isSelf
                  ? avatar
                  : "🎧";
            const displayAvatar = member?.avatar ?? fallbackAvatar;

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isSelf ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className="shrink-0">
                  {displayAvatar &&
                  displayAvatar.startsWith &&
                  displayAvatar.startsWith("http") ? (
                    <img
                      src={displayAvatar}
                      alt={displayName}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="bg-secondary flex h-10 w-10 items-center justify-center rounded-full text-xl">
                      {displayAvatar}
                    </div>
                  )}
                </div>

                <div
                  className={`min-w-0 flex-1 ${isSelf ? "items-end" : "items-start"} flex flex-col`}
                >
                  <div
                    className={`flex ${isSelf ? "flex-row" : "flex-row-reverse"} items-baseline gap-2`}
                  >
                    {isHost && (
                      <span className="bg-primary/20 text-primary rounded-full px-1.5 py-0.5 text-xs font-medium">
                        host
                      </span>
                    )}

                    {member && !isHost && (
                      <span className="rounded-full bg-green-400/20 px-1.5 py-0.5 text-xs font-medium text-green-400">
                        listener
                      </span>
                    )}

                    <div
                      className={`flex flex-col ${isSelf ? "items-end" : "items-start"}`}
                    >
                      <span className="leading-none font-medium">{displayName}</span>
                      <span className="text-muted-foreground text-[11px]">
                        {displayTitle}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`mt-1 ${isSelf ? "items-end" : "items-start"} flex w-full flex-col`}
                  >
                    <p
                      className={`max-w-[85%] rounded-lg px-3 py-2 text-sm wrap-break-word ${
                        isSelf
                          ? "bg-primary/20 text-primary-foreground rounded-tr-none"
                          : "bg-secondary/50 rounded-tl-none"
                      }`}
                    >
                      {msg.message}
                    </p>
                    <span className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}

                      {msg.status === "failed" && (
                        <span className="text-destructive text-[10px] italic">
                          Failed
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      <div className="relative mt-4">
        {/* Emoji Picker */}
        {showEmojiPicker && (
          <div
            ref={emojiPickerRef}
            className="bg-card border-border animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-2 absolute right-0 bottom-full left-0 mb-2 rounded-lg border p-3 shadow-2xl"
          >
            <p className="text-muted-foreground mb-2 text-xs">Quick emojis</p>
            <div className="grid grid-cols-8 gap-2">
              {QUICK_EMOJIS.map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => handleEmojiClick(emoji)}
                  className="hover:bg-accent rounded p-1 text-2xl transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Input
              value={draftMessage}
              onChange={(e) => setDraftMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type a message..."
              className="bg-input border-border pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="absolute top-1/2 right-1 h-8 w-8 -translate-y-1/2"
            >
              <Smile className="h-4 w-4" />
            </Button>
          </div>
          <Button
            onClick={handleSend}
            className="bg-primary hover:bg-primary/90"
            disabled={!guestId}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
