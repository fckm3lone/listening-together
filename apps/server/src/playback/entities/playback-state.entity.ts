import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class PlaybackState {
  @Field({ nullable: true })
  trackId?: string;

  @Field()
  isPlaying!: boolean;

  @Field(() => Int)
  positionMs!: number;

  @Field()
  updatedAt!: Date;

  @Field(() => Float)
  serverTs!: number;
}
