import { Module } from '@nestjs/common';
import { PlaybackService } from './playback.service';
import { PlaybackResolver } from './playback.resolver';

@Module({
  providers: [PlaybackResolver, PlaybackService],
  exports: [PlaybackService],
})
export class PlaybackModule {}
