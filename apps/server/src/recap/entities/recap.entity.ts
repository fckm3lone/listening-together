import { Field, Int, ObjectType } from "@nestjs/graphql";
import { YoutubeVideo } from "src/youtube/entities/youtube-video.entity";

@ObjectType()
export class RecapTotals {
  @Field(() => Int)
  tracksPlayed!: number;

  @Field(() => Int)
  messages!: number;

  @Field(() => Int)
  reactions!: number;

  @Field(() => Int)
  uniqueMembers!: number;
}

@ObjectType()
export class RecapContributor {
  @Field()
  guestId!: string;

  @Field(() => Int)
  count!: number;
}

@ObjectType()
export class RecapMoment {
  @Field()
  trackId!: string;

  @Field(() => Int)
  bucketStartMs!: number;

  @Field(() => Int)
  count!: number;

  @Field(() => [String])
  topEmojis!: string[];
}

@ObjectType()
export class RecapBestTrack {
  @Field()
  trackId!: string;

  @Field(() => Int)
  reactionsCount!: number;

  @Field(() => YoutubeVideo)
  youtubeVideo!: YoutubeVideo;

  @Field(() => [RecapMoment])
  moments!: RecapMoment[];
}

@ObjectType()
export class RoomRecap {
  @Field()
  code!: string;

  @Field()
  startedAt!: Date;

  @Field({ nullable: true })
  endedAt?: Date;

  @Field(() => Int, { nullable: true })
  durationMs?: number;

  @Field(() => RecapTotals)
  totals!: RecapTotals;

  @Field(() => [RecapBestTrack])
  bestTracks!: RecapBestTrack[];

  @Field(() => [RecapContributor])
  topTrackAdders!: RecapContributor[];

  @Field(() => [RecapContributor])
  topChatters!: RecapContributor[];

  @Field(() => [RecapContributor])
  topReactors!: RecapContributor[];
}
