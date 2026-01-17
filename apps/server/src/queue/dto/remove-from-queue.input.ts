import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class RemoveFromQueueInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  queueItemId!: string;
}
