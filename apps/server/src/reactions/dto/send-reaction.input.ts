import { InputType, Int, Field } from "@nestjs/graphql";

@InputType()
export class SendReactionInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  trackId!: string;

  @Field()
  emoji!: string;

  @Field(() => Int)
  trackPosMs!: number;

  @Field({ nullable: true })
  clientEventId?: string;
}
