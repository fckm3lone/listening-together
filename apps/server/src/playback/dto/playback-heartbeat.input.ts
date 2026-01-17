import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class PlaybackHeartbeatInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field(() => Int)
  positionMs!: number;
}
