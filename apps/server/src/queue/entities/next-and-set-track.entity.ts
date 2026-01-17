import { Field, ObjectType } from '@nestjs/graphql';
import { NextTrack } from './next-track.entity';
import { Room } from 'src/rooms/entities/room.entity';
import { PlaybackState } from 'src/playback/entities/playback-state.entity';

@ObjectType()
export class NextAndSetTrackResult {
  @Field(() => NextTrack)
  next!: NextTrack;

  @Field(() => Room, { nullable: true })
  room?: Room;

  @Field(() => PlaybackState, { nullable: true })
  playback?: PlaybackState;
}
