import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class PresenceHeartbeatInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;
}
