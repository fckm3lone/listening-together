import { ObjectType, Field } from '@nestjs/graphql';
import { RoomMember } from './room-member.entity';
import { PlaybackState } from 'src/playback/entities/playback-state.entity';
import { QueueItem } from 'src/queue/entities/queue-item.entity';

@ObjectType()
export class Room {
  @Field()
  id!: string;

  @Field()
  code!: string;

  @Field()
  maxMembers!: number;

  @Field({ nullable: true })
  turnGuestId?: string;

  @Field()
  createdAt!: Date;

  @Field(() => [RoomMember])
  members!: RoomMember[];

  @Field(() => PlaybackState, { nullable: true })
  playback?: PlaybackState;

  @Field(() => [QueueItem], { nullable: true })
  queue?: QueueItem[];
}
