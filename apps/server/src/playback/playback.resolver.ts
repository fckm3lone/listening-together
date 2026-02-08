import { Resolver, Query, Mutation, Args, Int, Subscription } from "@nestjs/graphql";
import { PlaybackService } from "./playback.service";
import { PlaybackState } from "./entities/playback-state.entity";
import { PlaybackCommandInput } from "./dto/create-playback.input";
import { GraphQLError } from "graphql/error";
import { Inject } from "@nestjs/common";
import { PUB_SUB } from "../realtime/pubsub.provider";
import { PlaybackHeartbeatInput } from "./dto/playback-heartbeat.input";
import { PlayTrackAtInput } from "./dto/play-track-at.input";
import { YoutubeService } from "src/youtube/youtube.service";
import { ChatService } from "src/chat/chat.service";

@Resolver()
export class PlaybackResolver {
  constructor(
    private readonly playback: PlaybackService,
    private readonly youtube: YoutubeService,
    private readonly chat: ChatService,
    @Inject(PUB_SUB) private readonly pubSub: any,
  ) {}

  @Subscription(() => PlaybackState, {
    nullable: true,
    filter: (payload, variables) =>
      payload?.playbackUpdated?.code === variables.code,
    resolve: (payload) => {
      const state = payload?.playbackUpdated?.state;
      if (!state) return state;
      if (state.updatedAt && typeof state.updatedAt === "string") {
        return { ...state, updatedAt: new Date(state.updatedAt) };
      }
      return state;
    },
  })
  playbackUpdated(@Args("code") code: string) {
    return this.pubSub.asyncIterableIterator("PLAYBACK_UPDATED");
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async setCurrentTrack(@Args("input") input: PlaybackCommandInput) {
    if (!input.trackId) throw new Error("Track is required");
    const state = await this.playback.setCurrentTrack(
      input.code,
      input.guestId,
      input.trackId,
      input.positionMs ?? 0,
    );

    await this.pubSub.publish("PLAYBACK_UPDATED", {
      playbackUpdated: { code: input.code, state },
    });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async playTrackAt(@Args("input") input: PlayTrackAtInput) {
    if (!input.trackId) throw new Error("Track is required");
    const state = await this.playback.playTrackAt(
      input.code,
      input.guestId,
      input.trackId,
      input.positionMs ?? 0,
      input.autoPlay ?? true,
    );

    await this.pubSub.publish("PLAYBACK_UPDATED", {
      playbackUpdated: { code: input.code, state },
    });

    const video = await this.youtube.getVideoById(input.trackId);
    // или prisma.youtubeVideo.findUnique({ where: { id: input.trackId } })

    const chatMsg = await this.chat.addSystemMessage({
      code: input.code,
      guestId: input.guestId,
      type: "Track",
      text: "Playing track",
      meta: {
        trackId: input.trackId,
        title: video?.title ?? null,
        channelTitle: video?.channelTitle ?? null,
        thumbnailUrl: video?.thumbnailUrl ?? null,
      },
    });

    await this.pubSub.publish("CHAT_MESSAGE_ADDED", { messageAdded: chatMsg });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async play(@Args("input") input: PlaybackCommandInput) {
    const state = await this.playback.play(
      input.code,
      input.guestId,
      input.positionMs,
    );

    await this.pubSub.publish("PLAYBACK_UPDATED", {
      playbackUpdated: { code: input.code, state },
    });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async pause(@Args("input") input: PlaybackCommandInput) {
    const state = await this.playback.pause(
      input.code,
      input.guestId,
      input.positionMs,
    );
    await this.pubSub.publish("PLAYBACK_UPDATED", {
      playbackUpdated: { code: input.code, state },
    });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async seek(@Args("input") input: PlaybackCommandInput) {
    if (input.positionMs == null) throw new Error("PositionMs is required");
    const state = await this.playback.seek(
      input.code,
      input.guestId,
      input.positionMs,
    );

    await this.pubSub.publish("PLAYBACK_UPDATED", {
      playbackUpdated: { code: input.code, state },
    });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async playbackHeartbeat(@Args("input") input: PlaybackHeartbeatInput) {
    const state = await this.playback.playbackHeartbeat(
      input.code,
      input.guestId,
      input.positionMs,
    );

    if (state) {
      await this.pubSub.publish("PLAYBACK_UPDATED", {
        playbackUpdated: { code: input.code, state },
      });
    }

    return state;
  }

  @Query(() => PlaybackState, { nullable: true })
  getPlayback(@Args("code") code: string) {
    return this.playback.getPlayback(code);
  }
}
