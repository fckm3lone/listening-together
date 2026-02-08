import { Field, InputType, Int } from "@nestjs/graphql";

@InputType()
export class ReactionsInput {
  @Field()
  code: string;

  @Field()
  guestId: string;

  @Field(() => Int, { nullable: true })
  limit?: number;
}
