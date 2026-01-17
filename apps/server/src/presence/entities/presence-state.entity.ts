import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class PresenceState {
  @Field()
  code!: string;

  @Field(() => [String])
  onlineGuestIds!: string[];
}
