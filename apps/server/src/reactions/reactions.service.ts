import { Injectable } from "@nestjs/common";
import { GraphQLError } from "graphql/error";
import { PrismaService } from "src/prisma/prisma.service";

const MAX_POS_MS = 1000 * 60 * 60 * 6;

@Injectable()
export class ReactionsService {
  constructor(private readonly prisma: PrismaService) {}

  // РАЗБИТЬ СЕКУНДЫ НА ЧАНКИ
  private bucket(posMs: number) {
    return Math.floor(posMs / 5000) * 5000; // 5 секунд
  }

  // НОРМАЛИЗОВАТЬ ЭМОДЖИ
  private normilizeEmoji(emoji: string) {
    const e = (emoji ?? "").trim();
    if (!e) return null;
    if (e.length > 12) return null;
    return e;
  }

  // ОТПРАВИТЬ РЕАКЦИЮ
  async sendReaction(
    code: string,
    guestId: string,
    trackId: string,
    trackPosMs: number,
    emoji: string,
    clientEventId?: string,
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

    const e = this.normilizeEmoji(emoji);
    if (!e)
      throw new GraphQLError("Invalid emoji", {
        extensions: { code: "REACTION_INVALID" },
      });

    const pos = Math.max(0, Math.min(trackPosMs ?? 0, MAX_POS_MS));
    const bucket = this.bucket(pos);

    const row = await this.prisma.reactionEvent.create({
      data: {
        roomId: room.id,
        guestId,
        trackId,
        emoji: e,
        trackPosMs: pos,
        bucketMs: bucket,
      },
    });

    return {
      id: row.id,
      code,
      guestId: row.guestId,
      trackId: row.trackId,
      emoji: row.emoji,
      trackPosMs: row.trackPosMs,
      bucketMs: row.bucketMs,
      createdAt: row.createdAt,
      clientEventId: clientEventId ?? null,
    };
  }

  // ПОЛУЧИТЬ РЕАКЦИИ
  async getReactions(code: string, trackId: string, limit = 300) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      select: { id: true },
    });
    if (!room)
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });

    const take = Math.max(1, Math.min(limit, 500));

    const rows = await this.prisma.reactionEvent.findMany({
      where: { roomId: room.id, trackId },
      orderBy: { createdAt: "asc" },
      take,
    });

    return rows.map((r) => ({
      id: r.id,
      code,
      guestId: r.guestId,
      trackId: r.trackId,
      emoji: r.emoji,
      trackPosMs: r.trackPosMs,
      bucketMs: r.bucketMs,
      createdAt: r.createdAt,
    }));
  }

  // ПОЛУЧИТЬ МОМЕНТЫ
  async getMoments(code: string, trackId: string, limitBuckets = 80) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      select: { id: true },
    });
    if (!room)
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });

    const takeBuckets = Math.max(1, Math.min(limitBuckets, 200));

    const events = await this.prisma.reactionEvent.findMany({
      where: { roomId: room.id, trackId },
      select: { bucketMs: true, emoji: true, guestId: true, createdAt: true },
      orderBy: { createdAt: "asc" },
      take: 8000,
    });

    if (events.length === 0) return [];

    const bucketMap = new Map<
      number,
      {
        total: number;
        emojiMap: Map<
          string,
          { count: number; guestIds: string[]; seen: Set<string> }
        >;
      }
    >();

    for (const e of events) {
      const b = e.bucketMs;

      let bucket = bucketMap.get(b);
      if (!bucket) {
        bucket = { total: 0, emojiMap: new Map() };
        bucketMap.set(b, bucket);
      }

      bucket.total += 1;

      let em = bucket.emojiMap.get(e.emoji);
      if (!em) {
        em = { count: 0, guestIds: [], seen: new Set<string>() };
        bucket.emojiMap.set(e.emoji, em);
      }

      em.count += 1;

      // уникальные guestIds в порядке появления
      if (!em.seen.has(e.guestId)) {
        em.seen.add(e.guestId);
        em.guestIds.push(e.guestId);
      }
    }

    // timeline: сортируем бакеты по времени
    const bucketMsList = [...bucketMap.keys()].sort((a, b) => a - b);

    const slicedBuckets =
      bucketMsList.length > takeBuckets
        ? bucketMsList.slice(bucketMsList.length - takeBuckets)
        : bucketMsList;

    const moments = slicedBuckets.map((bucketMs) => {
      const bucket = bucketMap.get(bucketMs)!;

      const topReactions = [...bucket.emojiMap.entries()]
        .map(([emoji, v]) => ({
          emoji,
          count: v.count,
          guestIds: v.guestIds,
        }))
        .sort((a, c) => c.count - a.count || a.emoji.localeCompare(c.emoji))
        .slice(0, 3);

      return {
        trackId,
        bucketMs,
        total: bucket.total,
        topReactions,
      };
    });

    return moments;
  }
}
