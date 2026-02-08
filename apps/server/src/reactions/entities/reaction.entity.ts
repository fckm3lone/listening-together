import { ObjectType, Field, Int, GraphQLISODateTime } from "@nestjs/graphql";

@ObjectType()
export class ReactionEvent {
  @Field()
  id!: string;

  @Field({ nullable: true })
  code?: string;

  @Field()
  guestId!: string;

  @Field()
  trackId!: string;

  @Field()
  emoji!: string;

  @Field(() => Int, { nullable: true })
  bucketMs?: number;

  @Field(() => Int)
  trackPosMs!: number;

  @Field({ nullable: true })
  clientEventId?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  createdAt!: Date;
}

@ObjectType()
export class MomentReaction {
  @Field()
  emoji!: string;

  @Field(() => Int)
  count!: number;

  @Field(() => [String])
  guestIds!: string[];
}

@ObjectType()
export class Moment {
  @Field()
  trackId!: string;

  @Field(() => Int)
  bucketMs!: number;

  @Field(() => Int)
  total!: number;

  @Field(() => [MomentReaction])
  topReactions!: MomentReaction[];
}
