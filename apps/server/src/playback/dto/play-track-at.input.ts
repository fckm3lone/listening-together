import { Field, InputType, Int } from "@nestjs/graphql";

@InputType()
export class PlayTrackAtInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  trackId!: string;

  @Field(() => Int)
  positionMs!: number;

  @Field({ nullable: true })
  autoPlay?: boolean;
}
