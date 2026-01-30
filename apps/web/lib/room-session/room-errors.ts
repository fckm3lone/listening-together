// src/room/session/room-errors.ts

import type { RoomJoinErrorCode } from "@/stores/roomSession.store";

export function extractJoinErrorCode(e: unknown): RoomJoinErrorCode {
  const anyErr = e as any;
  const code = anyErr?.graphQLErrors?.[0]?.extensions?.code;

  if (code === "ROOM_NOT_FOUND") return "ROOM_NOT_FOUND";
  if (code === "ROOM_FULL") return "ROOM_FULL";
  if (code === "NOT_A_MEMBER") return "NOT_A_MEMBER";
  return "UNKNOWN";
}

export function extractJoinErrorMessage(e: unknown): string {
  const anyErr = e as any;
  return anyErr?.graphQLErrors?.[0]?.message ?? anyErr?.message ?? "Unknown error";
}
