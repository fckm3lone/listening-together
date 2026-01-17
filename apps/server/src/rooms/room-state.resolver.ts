import { Args, Resolver } from '@nestjs/graphql';
import { RoomsResolver } from './rooms.resolver';
import { RoomsService } from './rooms.service';
import { PlaybackService } from 'src/playback/playback.service';
import { PresenceService } from 'src/presence/presence.service';
import { Query } from '@nestjs/graphql';
import { RoomState } from './entities/room-state.entity';

@Resolver()
export class RoomStateResolver {
  constructor(
    private readonly rooms: RoomsService,
    private readonly playback: PlaybackService,
    private readonly presence: PresenceService,
  ) {}

  @Query(() => RoomState)
  async roomState(@Args('code') code: string) {
    const room = await this.rooms.getRoomByCode(code);
    const playback = await this.playback.getPlayback(code);
    const onlineGuestIds = await this.presence.getOnlineGuestIds(code);

    return {
      room: room ?? undefined,
      playback: playback ?? undefined,
      presence: { code, onlineGuestIds },
    };
  }
}
