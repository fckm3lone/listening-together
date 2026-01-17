import { Injectable } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { GraphQLError } from 'graphql';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RoomsService {
  constructor(private readonly prisma: PrismaService) {}

  // ППОЛУЧИТЬ УНИКАЛЬНЫЙ ID КОМНАТЫ
  private async generateUniqueCode(): Promise<string> {
    for (let i = 0; i < 10; i++) {
      const code = randomBytes(3).toString('hex').toUpperCase();
      const exists = await this.prisma.room.findUnique({ where: { code } });
      if (!exists) return code;
    }

    throw new GraphQLError('Failed to generate room code', {
      extensions: { code: 'INTERNAL_SERVER_ERROR' },
    });
  }

  // СОЗДАТЬ КОМНАТУ
  async createRoom(guestId: string, nickname: string) {
    const code = await this.generateUniqueCode();

    return this.prisma.room.create({
      data: {
        code,
        maxMembers: 2,
        members: {
          create: { guestId, nickname, role: 'host' },
        },
      },
      include: { members: true },
    });
  }

  // ПРИСОЕДИНИТЬСЯ К КОМНАТЕ
  async joinRoom(code: string, guestId: string, nickname: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: { members: true },
    });

    if (!room) {
      throw new GraphQLError('Room not found', {
        extensions: { code: 'ROOM_NOT_FOUND' },
      });
    }

    if (room.members.length >= room.maxMembers) {
      throw new GraphQLError('Room is full', {
        extensions: { code: 'ROOM_FULL' },
      });
    }

    const already = room.members.find((m) => m.guestId === guestId);
    if (already) return room;

    return this.prisma.room.update({
      where: { id: room.id },
      data: {
        members: {
          create: {
            guestId,
            nickname,
            role: 'listener',
          },
        },
      },
      include: { members: true },
    });
  }

  // ПОЛУЧИТЬ КОМНАТУ (строго, с ошибкой)
  async getRoom(code: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { orderBy: { order: 'asc' }, include: { youtubeVideo: true } },
      },
    });

    if (!room) {
      throw new GraphQLError('Room not found', {
        extensions: { code: 'ROOM_NOT_FOUND' },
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
        queue: { orderBy: { order: 'asc' }, include: { youtubeVideo: true } },
      },
    });
  }
}
