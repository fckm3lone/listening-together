import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class PlayQueueItemInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  queueItemId!: string;

  @Field({ nullable: true })
  autoPlay?: boolean;
}
