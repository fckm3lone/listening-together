import { create } from "zustand";
import { useProfileStore } from "./profile.store";

export interface ChatMessage {
  id: string;
  guestId?: string | null;
  message: string;
  type: "Member" | "Reaction" | "Track" | "Join" | "Create" | "Leave";
  meta?: any;
  timestamp: number;
  status?: "pending" | "sent" | "failed";
  createdAt?: string;
}

interface ChatState {
  messages: ChatMessage[];
  draftMessage: string;
  showEmojiPicker: boolean;
  setDraftMessage: (message: string) => void;
  setShowEmojiPicker: (show: boolean) => void;
  appendEmoji: (emoji: string) => void;
  sendMessageLocal: () => string | null;
  upsertMessage: (msg: ChatMessage) => void;
  prependMessages: (msgs: ChatMessage[]) => void;
  markMessageSent: (tempId: string, real: ChatMessage) => void;
  markMessageFailed: (tempId: string) => void;
  clear: () => void;
}

const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : String(Date.now());

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  draftMessage: "",
  showEmojiPicker: false,
  setDraftMessage: (draftMessage) => set({ draftMessage }),
  setShowEmojiPicker: (showEmojiPicker) => set({ showEmojiPicker }),
  appendEmoji: (emoji) =>
    set((state) => ({
      draftMessage: state.draftMessage + emoji,
      showEmojiPicker: false,
    })),
  prependMessages: (msgs) =>
    set((state) => {
      if (!msgs.length) return state;

      const existing = new Set(state.messages.map((m) => m.id));
      const toAdd = msgs.filter((m) => !existing.has(m.id));

      if (!toAdd.length) return state;

      // prepend: старые идут в начало
      return { messages: [...toAdd, ...state.messages] };
    }),
  upsertMessage: (msg) =>
    set((state) => {
      // normalize legacy field name
      const normalized: ChatMessage = {
        ...msg,
        createdAt:
          (msg as any).createdAt ?? (msg as any).serverCreatedAt ?? msg.createdAt,
      };

      const idx = state.messages.findIndex((m) => m.id === normalized.id);
      if (idx === -1) {
        console.log("[incoming chat msg]", normalized);
        return { messages: [...state.messages, normalized] };
      }

      const prev = state.messages[idx];

      // merge without overwriting existing fields with undefined
      const merged: ChatMessage = {
        ...prev,
        ...Object.fromEntries(
          Object.entries(normalized).filter(([, v]) => v !== undefined),
        ),
      };

      const next = state.messages.slice();
      next[idx] = merged;
      console.log("[incoming chat msg]", merged);
      return { messages: next };
    }),
  markMessageSent: (tempId, real) =>
    set((state) => {
      // убрать возможные дубли real.id
      const cleaned = state.messages.filter((m) => m.id !== real.id);

      const idx = cleaned.findIndex((m) => m.id === tempId);
      if (idx === -1) {
        // если temp уже исчез — просто upsert real в конец
        return { messages: [...cleaned, real] };
      }

      const next = cleaned.slice();
      next[idx] = {
        ...real,
        createdAt:
          (real as any).createdAt ?? (real as any).serverCreatedAt ?? real.createdAt,
        status: "sent",
      } as ChatMessage; // заменить temp на real в той же позиции
      return { messages: next };
    }),
  markMessageFailed: (tempId) =>
    set((state) => {
      const index = state.messages.findIndex((m) => m.id === tempId);
      if (index === -1) {
        return state;
      }
      const messages = [...state.messages];
      messages[index] = { ...messages[index], status: "failed" };
      return { messages };
    }),
  clear: () => set({ messages: [], draftMessage: "", showEmojiPicker: false }),
  sendMessageLocal: () => {
    const trimmed = get().draftMessage.trim();
    if (!trimmed) {
      return null;
    }

    const { guestId } = useProfileStore.getState();
    if (!guestId) {
      return null;
    }

    const tempId = makeId();
    const msg: ChatMessage = {
      id: tempId,
      guestId,
      type: "Member",
      message: trimmed,
      timestamp: Date.now(),
      createdAt: new Date().toISOString(),
      status: "pending",
    };

    set((state) => ({
      messages: [...state.messages, msg],
      draftMessage: "",
      showEmojiPicker: false,
    }));

    return tempId;
  },
}));
