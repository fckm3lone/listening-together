import { LeavePresenceDocument } from "@/graphql/generated";
import { useMutation } from "@apollo/client/react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type RoomJoinErrorCode =
  | "ROOM_NOT_FOUND"
  | "ROOM_FULL"
  | "NOT_A_MEMBER"
  | "UNKNOWN";

type RoomSessionState = {
  hydrated: boolean;
  roomCode: string | null;
  lastError: { code: RoomJoinErrorCode; message: string } | null;

  setRoomCode: (code: string | null) => void;
  setError: (err: RoomSessionState["lastError"]) => void;
  clearError: () => void;
  leaveRoom: () => void;
};

export const useRoomSessionStore = create<RoomSessionState>()(
  persist(
    (set) => ({
      hydrated: false,
      roomCode: null,
      lastError: null,
      setRoomCode: (roomCode) => set({ roomCode }),
      setError: (lastError) => set({ lastError }),
      clearError: () => set({ lastError: null }),
      leaveRoom: () => {
        set({ roomCode: null });
        localStorage.removeItem("lt_room_session");
      },
    }),
    {
      name: "lt_room_session",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        roomCode: s.roomCode,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true;
      },
    },
  ),
);
