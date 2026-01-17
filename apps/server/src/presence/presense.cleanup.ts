import { Inject, Injectable } from '@nestjs/common';
import { PresenceService } from './presence.service';
import { PUB_SUB } from 'src/realtime/pubsub.provider';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class PresenceCleanup {
  constructor(
    private readonly presenceService: PresenceService,
    @Inject(PUB_SUB) private readonly pubSub: any,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async tick() {
    const rooms = await this.presenceService.listActiveRooms();

    for (const code of rooms) {
      const { stale, online } = await this.presenceService.pruneInactive(code);

      if (stale.length > 0)
        await this.pubSub.publish('PRESENCE_UPDATED', {
          presenceUpdated: { code, state: { code, onlineGuestIds: online } },
        });

      const del = await this.presenceService.maybeDeleteEmptyRoom(code);
      if (del.deleted)
        await this.pubSub.publish('ROOM_DELETED', {
          roomDeleted: { code, event: { code, reason: 'EMPTY_TOO_LONG' } },
        });
    }
  }
}
