import { Field, ObjectType } from '@nestjs/graphql';
import { Room } from './room.entity';
import { PlaybackState } from 'src/playback/entities/playback-state.entity';
import { PresenceState } from 'src/presence/entities/presence-state.entity';

@ObjectType()
export class RoomState {
  @Field(() => Room, { nullable: true })
  room?: Room;

  @Field(() => PlaybackState, { nullable: true })
  playback?: PlaybackState;

  @Field(() => PresenceState)
  presence!: PresenceState;
}
