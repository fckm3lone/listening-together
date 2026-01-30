import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class SendMessageInput {
  @Field()
  code!: string;

  @Field()
  text!: string;

  @Field()
  guestId!: string;
}
