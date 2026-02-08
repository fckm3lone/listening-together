import { Injectable } from "@nestjs/common";
import { GraphQLError } from "graphql";
import { PrismaService } from "src/prisma/prisma.service";

type RecapOptions = {
  bestTracksLimit?: number; // default 10
  momentsPerTrack?: number; // default 12
  topContributorsLimit?: number; // default 10
};

@Injectable()
export class RecapService {
  constructor(private readonly prisma: PrismaService) {}

  async getRoomRecap(code: string, opts: RecapOptions = {}) {
    const bestTracksLimit = opts.bestTracksLimit ?? 10;
    const momentsPerTrack = opts.momentsPerTrack ?? 12;
    const topContributorsLimit = opts.topContributorsLimit ?? 10;

    const room = await this.prisma.room.findUnique({
      where: { code },
      select: {
        id: true,
        code: true,
        createdAt: true,
        members: { select: { guestId: true } },
      },
    });

    if (!room) {
      throw new GraphQLError("Room not found", {
        extensions: { code: "ROOM_NOT_FOUND" },
      });
    }

    const roomId = room.id;

    // ---- totals / time range (TrackPlay) ----
    const [playsAgg, messagesCount, reactionsCount] = await Promise.all([
      this.prisma.trackPlay.aggregate({
        where: { roomId },
        _count: { _all: true },
        _min: { startedAt: true },
        _max: { endedAt: true },
      }),
      this.prisma.chatMessage.count({ where: { roomId } }),
      this.prisma.reactionEvent.count({ where: { roomId } }),
    ]);

    const startedAt = playsAgg._min.startedAt ?? room.createdAt;
    const endedAt = playsAgg._max.endedAt ?? undefined;
    const durationMs = endedAt
      ? Math.max(0, endedAt.getTime() - startedAt.getTime())
      : undefined;

    const uniqueMembers = new Set(room.members.map((m) => m.guestId)).size;

    // ---- top contributors ----
    const [topTrackAddersAgg, topChattersAgg, topReactorsAgg] = await Promise.all([
      this.prisma.trackPlay.groupBy({
        by: ["addedByGuestId"],
        where: { roomId, addedByGuestId: { not: null } },
        _count: { addedByGuestId: true },
        orderBy: { _count: { addedByGuestId: "desc" } },
        take: topContributorsLimit,
      }),
      this.prisma.chatMessage.groupBy({
        by: ["guestId"],
        where: { roomId, guestId: { not: null }, type: "Member" },
        _count: { guestId: true },
        orderBy: { _count: { guestId: "desc" } },
        take: topContributorsLimit,
      }),
      this.prisma.reactionEvent.groupBy({
        by: ["guestId"],
        where: { roomId },
        _count: { guestId: true },
        orderBy: { _count: { guestId: "desc" } },
        take: topContributorsLimit,
      }),
    ]);

    const topTrackAdders = topTrackAddersAgg.map((x) => ({
      guestId: x.addedByGuestId as string,
      count: x._count.addedByGuestId,
    }));

    const topChatters = topChattersAgg.map((x) => ({
      guestId: x.guestId!,
      count: x._count.guestId,
    }));

    const topReactors = topReactorsAgg.map((x) => ({
      guestId: x.guestId,
      count: x._count.guestId,
    }));

    // ---- BEST TRACKS: top by reactions count ----
    const topTracksAgg = await this.prisma.reactionEvent.groupBy({
      by: ["trackId"],
      where: { roomId },
      _count: { trackId: true },
      orderBy: { _count: { trackId: "desc" } },
      take: bestTracksLimit,
    });

    const topTrackIds = topTracksAgg.map((t) => t.trackId);

    if (topTrackIds.length === 0) {
      return {
        code: room.code,
        startedAt,
        endedAt,
        durationMs,
        totals: {
          tracksPlayed: playsAgg._count._all,
          messages: messagesCount,
          reactions: reactionsCount,
          uniqueMembers,
        },
        bestTracks: [],
        topTrackAdders,
        topChatters,
        topReactors,
      };
    }

    const videos = await this.prisma.youtubeVideo.findMany({
      where: { id: { in: topTrackIds } },
    });
    const videoById = new Map(videos.map((v) => [v.id, v]));

    const bucketsAgg = await this.prisma.reactionEvent.groupBy({
      by: ["trackId", "bucketMs"],
      where: { roomId, trackId: { in: topTrackIds } },
      _count: { bucketMs: true },
      orderBy: { _count: { bucketMs: "desc" } },
      take: bestTracksLimit * momentsPerTrack * 6, // запас, чтобы хватило на каждый трек
    });

    const bucketsByTrack = new Map<
      string,
      Array<{ bucketMs: number; count: number }>
    >();
    for (const b of bucketsAgg) {
      const arr = bucketsByTrack.get(b.trackId) ?? [];
      if (arr.length >= momentsPerTrack) continue;
      arr.push({ bucketMs: b.bucketMs, count: b._count.bucketMs });
      bucketsByTrack.set(b.trackId, arr);
    }

    const bucketMsSet = new Set<number>();
    for (const trackId of topTrackIds) {
      const arr = bucketsByTrack.get(trackId) ?? [];
      for (const it of arr) bucketMsSet.add(it.bucketMs);
    }
    const bucketMsList = Array.from(bucketMsSet);

    const emojiAgg = await this.prisma.reactionEvent.groupBy({
      by: ["trackId", "bucketMs", "emoji"],
      where: {
        roomId,
        trackId: { in: topTrackIds },
        bucketMs: { in: bucketMsList },
      },
      _count: { emoji: true },
      orderBy: { _count: { emoji: "desc" } },
      take: topTrackIds.length * bucketMsList.length * 5, // запас
    });

    // выберем ТОП-3 emoji для каждой пары (trackId:bucketMs)
    const selectedPairs = new Set<string>();
    for (const trackId of topTrackIds) {
      const arr = bucketsByTrack.get(trackId) ?? [];
      for (const it of arr) selectedPairs.add(`${trackId}:${it.bucketMs}`);
    }

    // собираем все emoji-агрегации по выбранным парам
    const emojisByPair = new Map<string, Array<{ emoji: string; count: number }>>();
    for (const e of emojiAgg) {
      const key = `${e.trackId}:${e.bucketMs}`;
      if (!selectedPairs.has(key)) continue;

      const arr = emojisByPair.get(key) ?? [];
      arr.push({ emoji: e.emoji, count: e._count.emoji });
      emojisByPair.set(key, arr);
    }

    // нормализуем: сортируем по count desc и режем до 3
    const topEmojisByPair = new Map<string, string[]>();
    for (const [key, arr] of emojisByPair) {
      const top = arr
        .sort((a, b) => b.count - a.count)
        .slice(0, 3)
        .map((x) => x.emoji);
      topEmojisByPair.set(key, top);
    }

    // ---- build bestTracks ----
    const reactionsCountByTrack = new Map<string, number>(
      topTracksAgg.map((t) => [t.trackId, t._count.trackId]),
    );

    const bestTracks = topTrackIds
      .map((trackId) => {
        const moments = (bucketsByTrack.get(trackId) ?? []).map((m) => {
          const key = `${trackId}:${m.bucketMs}`;
          const topEmojis = topEmojisByPair.get(key) ?? [];
          const topEmoji = topEmojis[0] ?? "🔥";
          return {
            trackId,
            bucketStartMs: m.bucketMs,
            count: m.count,
            topEmoji,
            topEmojis,
          };
        });

        return {
          trackId,
          reactionsCount: reactionsCountByTrack.get(trackId) ?? 0,
          youtubeVideo: videoById.get(trackId),
          moments,
        };
      })
      .filter((t) => !!t.youtubeVideo); // если видео нет в БД — пропустим

    return {
      code: room.code,
      startedAt,
      endedAt,
      durationMs,
      totals: {
        tracksPlayed: playsAgg._count._all,
        messages: messagesCount,
        reactions: reactionsCount,
        uniqueMembers,
      },
      bestTracks,
      topTrackAdders,
      topChatters,
      topReactors,
    };
  }
}
