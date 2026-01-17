import { Module } from '@nestjs/common';
import { YoutubeService } from './youtube.service';
import { YoutubeResolver } from './youtube.resolver';

@Module({
  providers: [YoutubeResolver, YoutubeService],
  exports: [YoutubeService],
})
export class YoutubeModule {}
