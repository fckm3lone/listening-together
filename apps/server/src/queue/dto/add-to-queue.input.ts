import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class AddToQueueInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  trackId!: string;
}
