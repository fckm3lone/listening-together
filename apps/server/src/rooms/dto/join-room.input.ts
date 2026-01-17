import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class JoinRoomInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  nickname!: string;
}
