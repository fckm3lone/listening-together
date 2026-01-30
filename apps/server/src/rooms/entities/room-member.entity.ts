import { Field, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class RoomMember {
  @Field()
  id!: string;

  @Field()
  guestId!: string;

  @Field()
  nickname!: string;

  @Field({ nullable: true })
  title?: string;

  @Field()
  avatar!: string;

  @Field()
  role!: "host" | "listener";

  @Field()
  joinedAt!: Date;
}
