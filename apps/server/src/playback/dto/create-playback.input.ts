import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class PlaybackCommandInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field({ nullable: true })
  trackId?: string;

  @Field(() => Int, { nullable: true })
  positionMs?: number;
}
