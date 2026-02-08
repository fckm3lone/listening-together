import { Injectable } from "@nestjs/common";
import { randomBytes } from "crypto";
import { GraphQLError } from "graphql";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class RoomsService {
  constructor(private readonly prisma: PrismaService) {}

  // ПОЛУЧИТЬ УНИКАЛЬНЫЙ ID КОМНАТЫ
  private async generateUniqueCode(): Promise<string> {
    for (let i = 0; i < 10; i++) {
      const code = randomBytes(3).toString("hex").toUpperCase();
      const exists = await this.prisma.room.findUnique({ where: { code } });
      if (!exists) return code;
    }

    throw new GraphQLError("Failed to generate room code", {
      extensions: { code: "INTERNAL_SERVER_ERROR" },
    });
  }

  // СОЗДАТЬ КОМНАТУ
  async createRoom(
    guestId: string,
    nickname: string,
    avatar: string,
    title?: string,
  ) {
    const code = await this.generateUniqueCode();

    return this.prisma.room.create({
      data: {
        code,
        maxMembers: 2,
        members: {
          create: {
            guestId,
            nickname,
            title: title ?? undefined,
            avatar,
            role: "host",
          },
        },
      },
      include: { members: true },
    });
  }

  // ПРИСОЕДИНИТЬСЯ К КОМНАТЕ
  async joinRoom(
    code: string,
    guestId: string,
    nickname: string,
    avatar: string,
    title?: string,
  ) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { include: { youtubeVideo: true }, orderBy: { order: "asc" } },
      },
    });

    if (!room) {
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });
    }

    const already = room.members.find((m) => m.guestId === guestId);
    if (already) return { room, already: true };

    if (room.members.length >= room.maxMembers) {
      throw new GraphQLError("Room is full", {
        extensions: { code: "ROOM_FULL" },
      });
    }

    const updatedRoom = await this.prisma.room.update({
      where: { id: room.id },
      data: {
        members: {
          create: {
            guestId,
            nickname,
            title: title ?? undefined,
            avatar,
            role: "listener",
          },
        },
      },
      include: {
        members: true,
        queue: { include: { youtubeVideo: true }, orderBy: { order: "asc" } },
      },
    });

    return { room: updatedRoom, already: false };
  }

  // ПОЛУЧИТЬ КОМНАТУ (строго, с ошибкой)
  async getRoom(code: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { orderBy: { order: "asc" }, include: { youtubeVideo: true } },
      },
    });

    if (!room) {
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });
    }

    return room;
  }

  // ПОЛУЧИТЬ КОМНАТУ (мягко, без ошибки)
  async getRoomByCode(code: string) {
    return await this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { orderBy: { order: "asc" }, include: { youtubeVideo: true } },
      },
    });
  }

  // ОБНОВИТЬ ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ
  async updateMemberProfile(
    code: string,
    guestId: string,
    patch: { nickname: string; title?: string; avatar: string },
  ) {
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

    await this.prisma.roomMember.update({
      where: { id: member.id },
      data: {
        nickname: patch.nickname,
        title: patch.title ?? undefined,
        avatar: patch.avatar,
      },
    });

    return await this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { include: { youtubeVideo: true }, orderBy: { order: "asc" } },
      },
    });
  }
}
