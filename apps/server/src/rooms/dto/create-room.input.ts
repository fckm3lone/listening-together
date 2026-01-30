import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateRoomInput {
  @Field()
  guestId!: string;

  @Field()
  nickname!: string;

  @Field({ nullable: true })
  title?: string;

  @Field()
  avatar!: string;
}
