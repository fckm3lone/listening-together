import { Injectable } from "@nestjs/common";
import { GraphQLError } from "graphql";
import { PlaybackService } from "src/playback/playback.service";
import { PrismaService } from "src/prisma/prisma.service";
import { RedisService } from "src/redis/redis.service";
import { YoutubeService } from "src/youtube/youtube.service";

@Injectable()
export class QueueService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly playback: PlaybackService,
    private readonly yt: YoutubeService,
    private readonly redis: RedisService,
  ) {}

  // ВЫБРАТЬ И ПОСТАВИТЬ СЛЕДУЮЩИЙ ТРЕК
  async nextAndSetTrack(code: string, guestId: string, autoPlay: boolean) {
    const next = await this.pickNextTrack(code, guestId);

    if (next.reason !== "OK" || !next.trackId) {
      return {
        next,
        room: await this.prisma.room.findUnique({
          where: { code },
          include: { members: true, queue: { orderBy: { order: "asc" } } },
        }),
        playback: await this.playback.getPlayback(code),
      };
    }

    const playback = await this.playback.setCurrentTrack(
      code,
      guestId,
      next.trackId,
      0,
    );

    const finalPlayback = autoPlay
      ? await this.playback.play(code, guestId, 0)
      : playback;

    const room = await this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { orderBy: { order: "asc" }, include: { youtubeVideo: true } },
      },
    });

    return { next, room, playback: finalPlayback, video: next.video };
  }

  // ПОСТАВИТЬ КОНКРЕТНЫЙ ТРЕК ИЗ ОЧЕРЕДИ (по кнопке Play на queueItem)
  async playQueueItem(
    code: string,
    guestId: string,
    queueItemId: string,
    autoPlay = true,
  ) {
    // проверим комнату и участника
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { orderBy: { order: "asc" }, include: { youtubeVideo: true } },
      },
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

    const item = room.queue.find((q) => q.id === queueItemId);
    if (!item)
      throw new GraphQLError("Queue item not found", {
        extensions: { code: "QUEUE_ITEM_NOT_FOUND" },
      });

    // удаляем элемент очереди и ставим трек атомарно
    await this.prisma.$transaction(async (tx) => {
      await tx.queueItem.delete({ where: { id: queueItemId } });

      // TrackPlay: фиксируем старт
      await tx.trackPlay.create({
        data: {
          roomId: room.id,
          trackId: item.trackId,
          addedByGuestId: item.addedByGuestId ?? null,
          startedAt: new Date(),
        },
      });
    });

    const playback = await this.playback.setCurrentTrack(
      code,
      guestId,
      item.trackId,
      0,
    );
    const finalPlayback = autoPlay
      ? await this.playback.play(code, guestId, 0)
      : playback;

    const freshRoom = await this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { orderBy: { order: "asc" }, include: { youtubeVideo: true } },
      },
    });

    return { room: freshRoom, playback: finalPlayback, video: item.youtubeVideo };
  }

  // ДОБАВИТЬ ТРЕК В ОЧЕРЕДЬ
  async addToQueue(code: string, guestId: string, trackId: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: { members: true, queue: true },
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

    const cached = await this.prisma.youtubeVideo.findUnique({
      where: { id: trackId },
    });

    const isStale =
      cached?.updatedAt &&
      Date.now() - new Date(cached.updatedAt).getTime() > 1000 * 60 * 60 * 24 * 7;

    if (!cached || isStale) {
      const video = await this.yt.getVideoById(trackId);
      if (!video)
        throw new GraphQLError("Youtube video not found or unavailible", {
          extensions: { code: "VIDEO_NOT_FOUND" },
        });

      await this.prisma.youtubeVideo.upsert({
        where: { id: trackId },
        create: {
          id: trackId,
          title: video.title,
          channelTitle: video.channelTitle,
          thumbnailUrl: video.thumbnailUrl,
          durationSec: video.durationSec,
        },
        update: {
          title: video.title,
          channelTitle: video.channelTitle,
          thumbnailUrl: video.thumbnailUrl,
          durationSec: video.durationSec,
        },
      });
    }
    const maxOrder = room.queue.reduce((acc, q) => Math.max(acc, q.order), 0);
    const order = maxOrder + 1;

    await this.prisma.queueItem.create({
      data: {
        roomId: room.id,
        addedByGuestId: guestId,
        trackId,
        order,
      },
    });

    return this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { orderBy: { order: "asc" }, include: { youtubeVideo: true } },
      },
    });
  }

  // УДАЛИТЬ ТРЕК ИЗ ОЧЕРЕДИ
  async removeFromQueue(code: string, guestId: string, queueItemId: string) {
    const room = await this.prisma.room.findUnique({
      where: { code },
      include: { members: true, queue: true },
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

    const item = room.queue.find((q) => q.id === queueItemId);
    if (!item)
      throw new GraphQLError("Queue item not found", {
        extensions: { code: "QUEUE_ITEM_NOT_FOUND" },
      });

    const isOwner = item.addedByGuestId === guestId;
    if (!isOwner)
      throw new GraphQLError("Not allowed", {
        extensions: { code: "NOT_ALLOWED" },
      });

    await this.prisma.queueItem.delete({ where: { id: queueItemId } });
    return this.prisma.room.findUnique({
      where: { code },
      include: {
        members: true,
        queue: { orderBy: { order: "asc" }, include: { youtubeVideo: true } },
      },
    });
  }

  // ВЫБРАТЬ СЛЕДУЮЩИЙ ТРЕК
  async pickNextTrack(code: string, guestId: string) {
    return this.prisma.$transaction(async (tx) => {
      const room = await tx.room.findUnique({
        where: { code },
        include: {
          members: true,
          queue: { include: { youtubeVideo: true }, orderBy: { order: "asc" } },
        },
      });
      if (!room)
        throw new GraphQLError("Room not found", {
          extensions: { code: "ROOM_NOT_FOUND" },
        });

      const host = room.members.find((m) => m.role === "host");
      if (!host || host.guestId != guestId)
        throw new GraphQLError("Only host can peek next", {
          extensions: { code: "NOT_HOST" },
        });

      if (room.queue.length == 0)
        return {
          trackId: null,
          selectedByGuestId: null,
          reason: "QUEUE_EMPTY" as const,
        };

      const membersOrder = room.members
        .slice()
        .sort((a, b) => a.joinedAt.getTime() - b.joinedAt.getTime());

      const firstGuest = membersOrder[0]?.guestId;
      const secondGuest = membersOrder[1]?.guestId;

      let turn = room.turnGuestId ?? firstGuest ?? host.guestId;

      const pickFrom = (gid: string) =>
        room.queue.find((q) => q.addedByGuestId === gid);

      let choosen = pickFrom(turn);

      if (!choosen && firstGuest && secondGuest) {
        const other = turn === firstGuest ? secondGuest : firstGuest;
        choosen = pickFrom(other);
      }

      if (!choosen)
        return {
          trackId: null,
          selectedByGuestId: null,
          reason: "QUEUE_EMPTY" as const,
        };

      await tx.queueItem.delete({ where: { id: choosen.id } });
      let nextTurn: string | null = turn;
      if (firstGuest && secondGuest)
        nextTurn = turn === firstGuest ? secondGuest : firstGuest;

      await tx.trackPlay.create({
        data: {
          roomId: room.id,
          trackId: choosen.trackId,
          addedByGuestId: choosen.addedByGuestId ?? null,
          startedAt: new Date(),
        },
      });

      await tx.room.update({
        where: { id: room.id },
        data: { turnGuestId: nextTurn },
      });

      return {
        trackId: choosen.trackId,
        selectedByGuestId: choosen.addedByGuestId,
        reason: "OK" as const,
        video: choosen.youtubeVideo,
      };
    });
  }

  // АТОМАРНО ПОСТАВИТЬ СЛЕДУЮЩИЙ ТРЕК
  async reportTrackEnded(code: string, guestId: string, trackId: string) {
    const lockKey = `room:${code}:ended:${trackId}`;
    const locked = await this.redis.raw().set(lockKey, "1", "EX", 30, "NX");

    if (!locked) {
      // уже обработали - ничего не изменилось
      return {
        next: { reason: "IGNORED", trackId: null, selectedByGuestId: null },
        room: null,
        playback: null,
      };
    }

    const state = await this.playback.getPlayback(code);

    if (!state?.trackId)
      return {
        next: {
          reason: "NO_CURRENT_TRACK",
          trackId: null,
          selectedByGuestId: null,
        },
        room: null,
        playback: null,
      };
    if (state.trackId !== trackId)
      return {
        next: {
          reason: "MISMATCH",
          trackId: null,
          selectedByGuestId: null,
        },
        room: null,
        playback: null,
      };

    try {
      const roomRow = await this.prisma.room.findUnique({
        where: { code },
        select: { id: true },
      });

      if (roomRow) {
        const open = await this.prisma.trackPlay.findFirst({
          where: { roomId: roomRow.id, trackId, endedAt: null },
          orderBy: { startedAt: "desc" },
          select: { id: true },
        });

        if (open)
          await this.prisma.trackPlay.update({
            where: { id: open.id },
            data: { endedAt: new Date() },
          });
      }
    } catch {}

    return this.nextAndSetTrack(code, guestId, true);
  }
}
