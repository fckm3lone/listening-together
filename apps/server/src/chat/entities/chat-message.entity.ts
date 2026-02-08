import { ObjectType, Field, Int } from "@nestjs/graphql";
import GraphQLJSON from "graphql-type-json";

@ObjectType()
export class ChatMessage {
  @Field()
  id!: string;

  @Field()
  code!: string;

  @Field({ nullable: true })
  guestId?: string;

  @Field()
  text!: string;

  @Field() type!: string;

  @Field(() => GraphQLJSON, { nullable: true })
  meta?: any;

  @Field()
  createdAt!: Date;
}
