export type RoomCode = string

export type RoomMember = {
    guestId: string
    nickname: string
    role: "host" | "listener"
}