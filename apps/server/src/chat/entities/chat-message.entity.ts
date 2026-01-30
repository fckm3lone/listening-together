import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class ChatMessage {
  @Field()
  id!: string;

  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  text!: string;

  @Field()
  createdAt!: Date;
}
