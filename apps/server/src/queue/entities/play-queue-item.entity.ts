import { Field, ObjectType } from "@nestjs/graphql";
import { PlaybackState } from "src/playback/entities/playback-state.entity";
import { Room } from "src/rooms/entities/room.entity";

@ObjectType()
export class PlayQueueItemResult {
  @Field(() => Room, { nullable: true })
  room?: Room;

  @Field(() => PlaybackState, { nullable: true })
  playback?: PlaybackState;
}
