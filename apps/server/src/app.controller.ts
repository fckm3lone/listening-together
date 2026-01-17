import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { RedisService } from './redis/redis.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  @Get('db/ping')
  async ping() {
    const rooms = await this.prisma.room.count();
    return {
      ok: true,
      rooms,
    };
  }

  @Get('redis/ping')
  async pingRedis() {
    await this.redis.set('test', 'ok', 60);
    const value = await this.redis.get('test');
    return { ok: true, value };
  }
}
