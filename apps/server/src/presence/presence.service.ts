import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { RedisService } from "src/redis/redis.service";

const ONLINE_TTL_ML = 30 * 60 * 1000; // 30 минут
const ACTIVE_ROOMS_KEY = "lt:active_rooms";

@Injectable()
export class PresenceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  private presenceKey(code: string) {
    return `room:${code}:presence`;
  }

  private emptySinceKey(code: string) {
    return `room:${code}:emptySince`;
  }

  // ПОМЕТИТЬ ПОЛЬЗОВАТЕЛЯ ОНЛАЙН
  async touch(code: string, guestId: string) {
    const now = Date.now();
    const key = this.presenceKey(code);

    await this.redis.raw().zadd(key, now, guestId);
    await this.redis.raw().sadd(ACTIVE_ROOMS_KEY, code);
    await this.redis.raw().del(this.emptySinceKey(code));

    return this.getOnlineGuestIds(code);
  }

  // ПОЛУЧИТЬ СПИСОК ОНЛАЙН ПОЛЬЗОВАТЕЛЕЙ КОМНАТЫ
  async getOnlineGuestIds(code: string) {
    const now = Date.now();
    const key = this.presenceKey(code);
    const ids = await this.redis.raw().zrangebyscore(key, now - ONLINE_TTL_ML, now);
    return ids as string[];
  }

  // ПОМЕТИТЬ ПОЛЬЗОВАТЕЛЯ ОФФЛАЙН
  async markOffline(code: string, guestId: string) {
    const key = this.presenceKey(code);
    await this.redis.raw().zrem(key, guestId);

    const online = await this.getOnlineGuestIds(code);
    if (online.length === 0)
      await this.redis.raw().setnx(this.emptySinceKey(code), String(Date.now()));
    return online;
  }

  async leaveRoom(code: string, guestId: string) {
    const key = this.presenceKey(code);
    await this.redis.raw().zrem(key, guestId);

    const room = await this.prisma.room.findUnique({ where: { code } });
    if (room)
      await this.prisma.roomMember.deleteMany({
        where: { roomId: room.id, guestId: guestId },
      });

    const online = await this.getOnlineGuestIds(code);
    if (online.length === 0)
      await this.redis.raw().setnx(this.emptySinceKey(code), String(Date.now()));
    return online;
  }

  // КИКНУТЬ ОФФЛАЙН ПОЛЬЗОВАТЕЛЕЙ
  async pruneInactive(code: string) {
    const now = Date.now();
    const key = this.presenceKey(code);

    const stale = (await this.redis
      .raw()
      .zrangebyscore(key, 0, now - ONLINE_TTL_ML)) as string[];
    if (stale.length)
      await this.redis.raw().zremrangebyscore(key, 0, now - ONLINE_TTL_ML);

    const room = await this.prisma.room.findUnique({ where: { code } });
    if (room)
      await this.prisma.roomMember.deleteMany({
        where: { roomId: room.id, guestId: { in: stale } },
      });

    const online = await this.getOnlineGuestIds(code);
    if (online.length === 0)
      await this.redis.raw().setnx(this.emptySinceKey(code), String(Date.now()));

    return { stale, online };
  }

  // УДАЛИТЬ ПУСТЫЕ КОМНАТЫ
  async maybeDeleteEmptyRoom(code: string) {
    const online = await this.getOnlineGuestIds(code);
    if (online.length > 0) return { deleted: false as const };

    const emptySinceRaw = await this.redis.get(this.emptySinceKey(code));
    if (!emptySinceRaw) {
      await this.redis.set(this.emptySinceKey(code), String(Date.now()), 60 * 60);
      return { deleted: false as const };
    }

    const emptySince = Number(emptySinceRaw);
    const now = Date.now();
    if (now - emptySince < ONLINE_TTL_ML) return { deleted: false as const };

    await this.prisma.room.delete({ where: { code } }).catch(() => null);

    await this.redis.del(this.presenceKey(code));
    await this.redis.del(this.emptySinceKey(code));
    await this.redis.raw().srem(ACTIVE_ROOMS_KEY, code);

    return { deleted: true as const };
  }

  // ПОЛУЧИТЬ СПИСОК НЕ ПУСТЫХ КОМНАТ
  async listActiveRooms(): Promise<string[]> {
    return (await this.redis.raw().smembers(ACTIVE_ROOMS_KEY)) as string[];
  }

  // ОБНОВЛЕНИЕ ОНЛАЙНА ПОЛЬЗОВАТЕЛЯ
  async presenceHeartbeat(code: string, guestId: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: { members: true },
    });
    if (!room) return null;

    const isMember = room.members.some((m) => m.guestId === guestId);
    if (!isMember) return null;

    const onlineGuestIds = await this.touch(code, guestId);
    return { code, onlineGuestIds };
  }
}
