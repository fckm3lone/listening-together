import { Module } from '@nestjs/common';
import { QueueService } from './queue.service';
import { QueueResolver } from './queue.resolver';
import { PlaybackModule } from 'src/playback/playback.module';
import { YoutubeModule } from 'src/youtube/youtube.module';
import { RedisModule } from 'src/redis/redis.module';

@Module({
  imports: [PlaybackModule, YoutubeModule, RedisModule],
  providers: [QueueResolver, QueueService],
})
export class QueueModule {}
