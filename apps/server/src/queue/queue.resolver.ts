import { Resolver, Query, Mutation, Args, Int, Subscription } from "@nestjs/graphql";
import { QueueService } from "./queue.service";
import { Room } from "src/rooms/entities/room.entity";
import { AddToQueueInput } from "./dto/add-to-queue.input";
import { RemoveFromQueueInput } from "./dto/remove-from-queue.input";
import { NextTrack } from "./entities/next-track.entity";
import { NextTrackInput } from "./dto/next-track.input";
import { Inject } from "@nestjs/common";
import { PUB_SUB } from "../realtime/pubsub.provider";
import { NextAndSetTrackResult } from "./entities/next-and-set-track.entity";
import { NextAndSetTrackInput } from "./dto/next-and-set-track.input";
import { ReportTrackEndedInput } from "./dto/report-track-ended.input";

@Resolver()
export class QueueResolver {
  constructor(
    private readonly queue: QueueService,
    @Inject(PUB_SUB) private readonly pubSub: any,
  ) {}

  @Subscription(() => Room, {
    filter: (payload, variables) => payload?.queueUpdated?.code === variables.code,
    resolve: (payload) => {
      const room = payload?.queueUpdated?.room;
      if (!room?.members) return room;
      return {
        ...room,
        members: room.members.map((member) => ({
          ...member,
          joinedAt:
            member.joinedAt instanceof Date
              ? member.joinedAt
              : new Date(member.joinedAt),
        })),
      };
    },
  })
  queueUpdated(@Args("code") code: string) {
    return this.pubSub.asyncIterableIterator("QUEUE_UPDATED");
  }

  @Mutation(() => NextAndSetTrackResult)
  async nextAndSetTrack(@Args("input") input: NextAndSetTrackInput) {
    const result = await this.queue.nextAndSetTrack(
      input.code,
      input.guestId,
      input.autoPlay,
    );

    if (result.room)
      await this.pubSub.publish("QUEUE_UPDATED", {
        queueUpdated: {
          code: input.code,
          room: result.room,
        },
      });

    if (result.playback)
      await this.pubSub.publish("PLAYBACK_UPDATED", {
        playbackUpdated: {
          code: input.code,
          state: result.playback,
        },
      });

    return result;
  }

  @Mutation(() => Room)
  async addToQueue(@Args("input") input: AddToQueueInput) {
    const room = await this.queue.addToQueue(
      input.code,
      input.guestId,
      input.trackId,
    );

    await this.pubSub.publish("QUEUE_UPDATED", {
      queueUpdated: { code: input.code, room },
    });

    return room;
  }

  @Mutation(() => Room)
  async removeFromQueue(@Args("input") input: RemoveFromQueueInput) {
    const room = await this.queue.removeFromQueue(
      input.code,
      input.guestId,
      input.queueItemId,
    );

    await this.pubSub.publish("QUEUE_UPDATED", {
      queueUpdated: { code: input.code, room },
    });

    return room;
  }

  @Mutation(() => NextTrack)
  async pickNextTrack(@Args("input") input: NextTrackInput) {
    const room = await this.queue.pickNextTrack(input.code, input.guestId);

    await this.pubSub.publish("QUEUE_UPDATED", {
      queueUpdated: { code: input.code, room },
    });

    return room;
  }

  @Mutation(() => NextAndSetTrackResult)
  async reportTrackEnded(@Args("input") input: ReportTrackEndedInput) {
    const result = await this.queue.reportTrackEnded(
      input.code,
      input.guestId,
      input.trackId,
    );

    if (result.room)
      await this.pubSub.publish("QUEUE_UPDATED", {
        queueUpdated: { code: input.code, room: result.room },
      });

    if (result.playback)
      await this.pubSub.publish("PLAYBACK_UPDATED", {
        playbackUpdated: { code: input.code, state: result.playback },
      });

    return result;
  }
}
