import { Field, Int, ObjectType } from '@nestjs/graphql';
import { YoutubeVideo } from 'src/youtube/entities/youtube-video.entity';

@ObjectType()
export class QueueItem {
  @Field()
  id!: string;

  @Field()
  trackId!: string;

  @Field(() => YoutubeVideo, { nullable: true })
  youtubeVideo?: YoutubeVideo;

  @Field()
  addedByGuestId!: string;

  @Field(() => Int)
  order!: number;

  @Field()
  createdAt!: Date;
}
