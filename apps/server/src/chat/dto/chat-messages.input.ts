import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class ChatMessagesInput {
  @Field()
  code!: string;

  @Field(() => Int, { nullable: true })
  limit?: number;

  @Field({ nullable: true })
  before?: string;
}
