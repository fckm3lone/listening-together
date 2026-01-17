import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  Subscription,
} from '@nestjs/graphql';
import { PresenceService } from './presence.service';
import { Inject } from '@nestjs/common';
import { PUB_SUB } from '../realtime/pubsub.provider';
import { PresenceState } from './entities/presence-state.entity';
import { PresenceHertbeatInput } from './dto/presence-heartbeat.input';
import { RoomDeletedEvent } from './entities/room-deleted.entity';

@Resolver(() => PresenceState)
export class PresenceResolver {
  constructor(
    private readonly presenceService: PresenceService,
    @Inject(PUB_SUB) private readonly pubSub: any,
  ) {}

  @Subscription(() => PresenceState, {
    filter: (payload, variables) =>
      payload?.presenceUpdated?.code === variables.code,
    resolve: (payload) => payload.presenceUpdated.state,
  })
  presenceUpdated(@Args('code') code: string) {
    return this.pubSub.asyncIterableIterator('PRESENCE_UPDATED');
  }

  @Subscription(() => RoomDeletedEvent, {
    filter: (payload, variables) =>
      payload?.roomDeleted?.code === variables.code,
    resolve: (payload) => payload.roomDeleted.event,
  })
  roomDeleted(@Args('code') code: string) {
    return this.pubSub.asyncIterableIterator('ROOM_DELETED');
  }

  @Query(() => PresenceState)
  async roomPresence(@Args('code') code: string) {
    const onlineGuestIds = await this.presenceService.getOnlineGuestIds(code);
    return { code, onlineGuestIds };
  }

  @Mutation(() => PresenceState, { nullable: true })
  async prsenceHeartbeat(@Args('input') input: PresenceHertbeatInput) {
    const state = await this.presenceService.presenceHeartbeat(
      input.code,
      input.guestId,
    );
    if (!state) return null;

    await this.pubSub.publish('PRESENCE_UPDATED', {
      presenceUpdated: { code: input.code, state },
    });
    return state;
  }
}
