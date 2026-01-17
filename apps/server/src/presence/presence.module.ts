import { Module } from '@nestjs/common';
import { PresenceService } from './presence.service';
import { PresenceResolver } from './presence.resolver';
import { PresenceCleanup } from './presense.cleanup';

@Module({
  providers: [PresenceResolver, PresenceService, PresenceCleanup],
  exports: [PresenceService],
})
export class PresenceModule {}
