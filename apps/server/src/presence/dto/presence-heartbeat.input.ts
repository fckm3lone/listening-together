import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class PresenceHertbeatInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;
}
