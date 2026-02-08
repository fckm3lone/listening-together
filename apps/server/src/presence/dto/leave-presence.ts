import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class LeavePresenceInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  nickname!: string;

  @Field()
  avatar!: string;

  @Field()
  title!: string;
}
