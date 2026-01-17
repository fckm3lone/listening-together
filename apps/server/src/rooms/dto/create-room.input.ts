import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateRoomInput {
  @Field()
  guestId!: string;

  @Field()
  nickname!: string;
}
