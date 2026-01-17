import { Field, ObjectType } from '@nestjs/graphql';
import { YoutubeVideo } from './youtube-video.entity';
import { FilesInterceptor } from '@nestjs/platform-express';

@ObjectType()
export class YoutubeSearchPage {
  @Field(() => [YoutubeVideo])
  items!: YoutubeVideo[];

  @Field({ nullable: true })
  nextPageToken?: string;
}
