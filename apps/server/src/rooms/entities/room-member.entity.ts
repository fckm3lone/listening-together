import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class RoomMember {
  @Field()
  guestId!: string;

  @Field()
  nickname!: string;

  @Field()
  role!: 'host' | 'listener';

  @Field()
  joinedAt!: Date;
}
