import { Injectable } from "@nestjs/common";
import { GraphQLError } from "graphql/error";
import { PrismaService } from "src/prisma/prisma.service";
import { RedisService } from "src/redis/redis.service";

type PlaybackStateJson = {
  trackId: string | null;
  isPlaying: boolean;
  positionMs: number;
  updatedAt: string;
  serverTs: number;
};

@Injectable()
export class PlaybackService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  private key(code: string) {
    return `room:${code}:playback`;
  }

  // ПОЛУЧИТЬ PLAYBACK СОСТОЯНИЕ
  async getPlayback(code: string) {
    const raw = await this.redis.get(this.key(code));
    if (!raw) return null;
    const data = JSON.parse(raw) as PlaybackStateJson;
    return {
      trackId: data.trackId ?? undefined,
      isPlaying: data.isPlaying,
      positionMs: data.positionMs,
      updatedAt: new Date(data.updatedAt),
      serverTs: data.serverTs,
    };
  }

  // ПРОВЕРИТЬ ВАЛИДНОСТЬ ХОСТА
  private async assertHost(code: string, guestId: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: { members: true },
    });
    if (!room)
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });

    const host = room.members.find((m) => m.role === "host");
    if (!host || host.guestId != guestId)
      throw new GraphQLError("Not host", { extensions: { code: "NOT_HOST" } });

    return room;
  }

  // ПРОВЕРИТЬ ВАЛИДНОСТЬ УЧАСТНИКА
  private async assertMember(code: string, guestId: string) {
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

    return room;
  }

  // СОХРАНИТЬ СОСТОЯНИЕ PLAYBACK В REDIS
  private async save(code: string, next: PlaybackStateJson) {
    await this.redis.set(this.key(code), JSON.stringify(next), 60 * 60 * 6);
  }

  // УСТАНОВИТЬ ТЕКУЩИЙ ТРЕК НА PLAYBACK
  async setCurrentTrack(
    code: string,
    guestId: string,
    trackId: string,
    positionMs = 0,
  ) {
    await this.assertMember(code, guestId);

    const now = Date.now();
    await this.save(code, {
      trackId,
      isPlaying: true,
      positionMs,
      updatedAt: new Date().toISOString(),
      serverTs: now,
    });

    return this.getPlayback(code);
  }

  async playTrackAt(
    code: string,
    guestId: string,
    trackId: string,
    positionMs: number,
    autoPlay = true,
  ) {
    await this.assertMember(code, guestId);
    const now = Date.now();

    await this.save(code, {
      trackId,
      isPlaying: !!autoPlay,
      positionMs: Math.max(0, positionMs ?? 0),
      updatedAt: new Date().toISOString(),
      serverTs: now,
    });

    return this.getPlayback(code);
  }

  // ЗАПУСТИТЬ ПРОИГРЫВАНИЕ ТРЕКА
  async play(code: string, guestId: string, positionMs?: number) {
    await this.assertMember(code, guestId);

    const current = (await this.getPlayback(code)) ?? {
      trackId: undefined,
      isPlaying: true,
      positionMs: 0,
      updatedAt: new Date(),
      serverTs: Date.now(),
    };

    const now = Date.now();

    await this.save(code, {
      trackId: current.trackId ?? null,
      isPlaying: true,
      positionMs: positionMs ?? current.positionMs,
      updatedAt: new Date().toISOString(),
      serverTs: now,
    });

    return this.getPlayback(code);
  }

  // ОСТАНОВИТЬ ПРОИГРЫВАНИЕ ТРЕКА
  async pause(code: string, guestId: string, positionMs?: number) {
    await this.assertMember(code, guestId);

    const current = (await this.getPlayback(code)) ?? {
      trackId: undefined,
      isPlaying: false,
      positionMs: 0,
      updatedAt: new Date(),
      serverTs: Date.now(),
    };

    const now = Date.now();

    await this.save(code, {
      trackId: current.trackId ?? null,
      isPlaying: false,
      positionMs: positionMs ?? current.positionMs,
      updatedAt: new Date().toISOString(),
      serverTs: now,
    });

    return this.getPlayback(code);
  }

  // УСТАНОВИТЬ ТЕКУЩЕЕ ВРЕМЯ ПРОИГРЫВАНИЯ ТРЕКА
  async seek(code: string, guestId: string, positionMs: number) {
    await this.assertMember(code, guestId);

    const current = (await this.getPlayback(code)) ?? {
      trackId: undefined,
      isPlaying: false,
      positionMs: 0,
      updatedAt: new Date(),
      serverTs: Date.now(),
    };

    const now = Date.now();

    await this.save(code, {
      trackId: current.trackId ?? null,
      isPlaying: current.isPlaying,
      positionMs,
      updatedAt: new Date().toISOString(),
      serverTs: now,
    });

    return this.getPlayback(code);
  }

  // СРОВНЯТЬ ТЕКУЩЕЕ ВРЕМЯ ПРОИГРЫАНИЕ С ХОСТОМ
  async playbackHeartbeat(code: string, guestId: string, positionMs: number) {
    await this.assertHost(code, guestId);

    const current = await this.getPlayback(code);
    if (!current?.trackId) return current;

    const now = Date.now();
    const next = {
      trackId: current.trackId,
      isPlaying: current.isPlaying,
      positionMs,
      updatedAt: new Date().toISOString(),
      serverTs: now,
    };

    await this.save(code, next);
    return await this.getPlayback(code);
  }
}
