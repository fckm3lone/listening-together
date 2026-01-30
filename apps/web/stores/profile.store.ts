import { title } from "process";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type Profile = {
  guestId: string;
  nickname: string;
  title: string;
  avatar: string;
};
type ProfileState = Profile & {
  hydrated: boolean;
  setNickname: (nickname: string) => void;
  setTitle: (title: string) => void;
  setAvatar: (avatar: string) => void;
  ensureGuestId: () => void;
  customAvatar: string;
  setCustomAvatar: (customAvatar: string) => void;
  useCustomAvatar: boolean;
  setIsCustomAvatar: (isCustom: boolean) => void;
};

const defaultProfile: Profile = {
  guestId: "",
  nickname: "Music",
  title: "listener",
  avatar: "🎧",
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      ...defaultProfile,
      customAvatar: "",
      setCustomAvatar: (url: string) => set({ customAvatar: url }),
      useCustomAvatar: false,
      setIsCustomAvatar: (isCustom) => set({ useCustomAvatar: isCustom }),
      hydrated: false,
      setNickname: (nickname) => set({ nickname }),
      setTitle: (title) => set({ title }),
      setAvatar: (avatar) => set({ avatar }),

      ensureGuestId: () => {
        const { guestId } = get();
        if (guestId) return;

        set({ guestId: crypto.randomUUID() });
      },
    }),
    {
      name: "lt_profile",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        guestId: s.guestId,
        nickname: s.nickname,
        title: s.title,
        avatar: s.avatar,
      }),
      onRehydrateStorage: () => (state) => {
        state?.ensureGuestId();
        state && (state.hydrated = true);
      },
    },
  ),
);
