import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { YoutubeService } from "./youtube.service";
import { YoutubeSearchPage } from "./entities/youtube-search-page.entity";
import { YoutubeVideo } from "./entities/youtube-video.entity";

@Resolver()
export class YoutubeResolver {
  constructor(private readonly yt: YoutubeService) {}

  @Query(() => YoutubeSearchPage)
  youtubeSearch(
    @Args("term") term: string,
    @Args("limit", { type: () => Int, nullable: true }) limit?: number,
    @Args("pageToken", { nullable: true }) pageToken?: string,
    @Args("onlyMusic", { nullable: true }) onlyMusic?: boolean,
  ) {
    return this.yt.search({ term, limit, pageToken, onlyMusic });
  }

  @Query(() => YoutubeVideo, { nullable: true })
  youtubeVideo(@Args("id") id: string) {
    return this.yt.getVideoById(id);
  }
}
