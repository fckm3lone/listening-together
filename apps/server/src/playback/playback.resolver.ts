import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  Subscription,
} from '@nestjs/graphql';
import { PlaybackService } from './playback.service';
import { PlaybackState } from './entities/playback-state.entity';
import { PlaybackCommandInput } from './dto/create-playback.input';
import { GraphQLError } from 'graphql/error';
import { Inject } from '@nestjs/common';
import { PUB_SUB } from '../realtime/pubsub.provider';
import { PlaybackHeartbeatInput } from './dto/playback-heartbeat.input';

@Resolver()
export class PlaybackResolver {
  constructor(
    private readonly playback: PlaybackService,
    @Inject(PUB_SUB) private readonly pubSub: any,
  ) {}

  @Subscription(() => PlaybackState, {
    nullable: true,
    filter: (payload, variables) =>
      payload?.playbackUpdated?.code === variables.code,
    resolve: (payload) => {
      const state = payload?.playbackUpdated?.state;
      if (!state) return state;
      if (state.updatedAt && typeof state.updatedAt === 'string') {
        return { ...state, updatedAt: new Date(state.updatedAt) };
      }
      return state;
    },
  })
  playbackUpdated(@Args('code') code: string) {
    return this.pubSub.asyncIterableIterator('PLAYBACK_UPDATED');
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async setCurrentTrack(@Args('input') input: PlaybackCommandInput) {
    if (!input.trackId) throw new Error('Track is required');
    const state = await this.playback.setCurrentTrack(
      input.code,
      input.guestId,
      input.trackId,
      input.positionMs ?? 0,
    );

    await this.pubSub.publish('PLAYBACK_UPDATED', {
      playbackUpdated: { code: input.code, state },
    });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async play(@Args('input') input: PlaybackCommandInput) {
    const state = await this.playback.play(
      input.code,
      input.guestId,
      input.positionMs,
    );

    await this.pubSub.publish('PLAYBACK_UPDATED', {
      playbackUpdated: { code: input.code, state },
    });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async pause(@Args('input') input: PlaybackCommandInput) {
    const state = await this.playback.pause(
      input.code,
      input.guestId,
      input.positionMs,
    );
    await this.pubSub.publish('PLAYBACK_UPDATED', {
      playbackUpdated: { code: input.code, state },
    });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async seek(@Args('input') input: PlaybackCommandInput) {
    if (input.positionMs == null) throw new Error('PositionMs is required');
    const state = await this.playback.seek(
      input.code,
      input.guestId,
      input.positionMs,
    );

    await this.pubSub.publish('PLAYBACK_UPDATED', {
      playbackUpdated: { code: input.code, state },
    });

    return state;
  }

  @Mutation(() => PlaybackState, { nullable: true })
  async playbackHeartbeat(@Args('input') input: PlaybackHeartbeatInput) {
    const state = await this.playback.playbackHeartbeat(
      input.code,
      input.guestId,
      input.positionMs,
    );

    if (state) {
      await this.pubSub.publish('PLAYBACK_UPDATED', {
        playbackUpdated: { code: input.code, state },
      });
    }

    return state;
  }

  @Query(() => PlaybackState, { nullable: true })
  getPlayback(@Args('code') code: string) {
    return this.playback.getPlayback(code);
  }
}
