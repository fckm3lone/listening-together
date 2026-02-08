import { Module } from "@nestjs/common";
import { PlaybackService } from "./playback.service";
import { PlaybackResolver } from "./playback.resolver";
import { YoutubeModule } from "src/youtube/youtube.module";
import { ChatModule } from "src/chat/chat.module";

@Module({
  imports: [YoutubeModule, ChatModule],
  providers: [PlaybackResolver, PlaybackService],
  exports: [PlaybackService],
})
export class PlaybackModule {}
