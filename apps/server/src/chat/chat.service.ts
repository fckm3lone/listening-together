import { Injectable } from "@nestjs/common";
import { GraphQLError } from "graphql/error";
import { text } from "node:stream/consumers";
import { PrismaService } from "src/prisma/prisma.service";

type SystemMessageType = "Reaction" | "Track" | "Join" | "Leave" | "Create";

@Injectable()
export class ChatService {
  constructor(private readonly prisma: PrismaService) {}

  private normalizeText(text: string) {
    return text.trim().replace(/\s+/g, " ");
  }

  async sendMessage(code: string, text: string, guestId: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: { members: true },
    });

    if (!room)
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });

    const member = room.members.find((m) => m.guestId === guestId);
    if (!member)
      throw new GraphQLError("Not a member", {
        extensions: { code: "NOT_A_MEMBER" },
      });

    const cleaned = this.normalizeText(text);
    if (!cleaned)
      throw new GraphQLError("Empty message", {
        extensions: { code: "CHAT_EMPTY" },
      });

    if (cleaned.length > 2000)
      throw new GraphQLError("Message too long", {
        extensions: { code: "CHAT_TOO_LONG" },
      });
    const msg = await this.prisma.chatMessage.create({
      data: {
        roomId: room.id,
        guestId,
        text: cleaned,
        type: "Member" as any,
      },
    });

    return {
      id: msg.id,
      code: room.code,
      guestId: msg.guestId,
      text: msg.text,
      type: msg.type,
      meta: msg.meta,
      createdAt: msg.createdAt,
    };
  }

  async getMessages(code: string, limit = 30, before?: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
    });

    if (!room)
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });

    const take = Math.min(Math.max(limit, 1), 100);

    const where: any = { roomId: room.id };
    if (before) {
      const dt = new Date(before);
      if (!Number.isNaN(dt.getTime())) where.createdAt = { lt: dt };
    }

    const rows = await this.prisma.chatMessage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take,
    });

    return rows.reverse().map((msg) => ({
      id: msg.id,
      code,
      guestId: msg.guestId,
      text: msg.text,
      type: msg.type,
      meta: msg.meta,
      createdAt: msg.createdAt,
    }));
  }

  async addSystemMessage(params: {
    code: string;
    type: SystemMessageType;
    text: string;
    meta?: any;
    guestId?: string;
  }) {
    const room = await this.prisma.room.findUnique({
      where: { code: params.code },
      include: { members: true },
    });

    if (!room)
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });

    const msg = await this.prisma.chatMessage.create({
      data: {
        roomId: room.id,
        guestId: params.guestId ?? undefined,
        text: params.text,
        type: params.type as any,
        meta: params.meta ?? undefined,
      },
    });

    return {
      id: msg.id,
      code: room.code,
      guestId: msg.guestId,
      text: msg.text,
      type: msg.type,
      meta: msg.meta,
      createdAt: msg.createdAt,
    };
  }
}
