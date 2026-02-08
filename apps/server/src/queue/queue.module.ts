import { Module } from "@nestjs/common";
import { QueueService } from "./queue.service";
import { QueueResolver } from "./queue.resolver";
import { PlaybackModule } from "src/playback/playback.module";
import { YoutubeModule } from "src/youtube/youtube.module";
import { RedisModule } from "src/redis/redis.module";
import { ChatModule } from "src/chat/chat.module";

@Module({
  imports: [PlaybackModule, YoutubeModule, RedisModule, ChatModule],
  providers: [QueueResolver, QueueService],
})
export class QueueModule {}
