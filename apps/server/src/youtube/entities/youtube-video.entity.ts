import { ObjectType, Field, Int } from '@nestjs/graphql';
import { FilesInterceptor } from '@nestjs/platform-express';

@ObjectType()
export class YoutubeVideo {
  @Field()
  id!: string; //videoId

  @Field()
  title!: string;

  @Field()
  channelTitle!: string;

  @Field({ nullable: true })
  thumbnailUrl?: string;

  @Field(() => Int, { nullable: true })
  durationSec?: number;
}
