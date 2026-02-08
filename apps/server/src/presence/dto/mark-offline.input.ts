import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class MarkOfflineInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;
}
