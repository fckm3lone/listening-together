import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { PrismaModule } from "./prisma/prisma.module";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { join } from "path";
import { RoomsModule } from "./rooms/rooms.module";
import { QueueModule } from "./queue/queue.module";
import { RedisModule } from "./redis/redis.module";
import { PlaybackModule } from "./playback/playback.module";
import { RealtimeModule } from "./realtime/realtime.module";
import { PresenceModule } from "./presence/presence.module";
import { ScheduleModule } from "@nestjs/schedule";
import { PresenceService } from "./presence/presence.service";
import { PUB_SUB } from "./realtime/pubsub.provider";
import { YoutubeModule } from "./youtube/youtube.module";
import { ChatModule } from "./chat/chat.module";
import { ReactionsModule } from "./reactions/reactions.module";
import { RecapModule } from "./recap/recap.module";

@Module({
  imports: [
    PrismaModule,
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      imports: [PresenceModule, RealtimeModule],
      inject: [PresenceService, PUB_SUB],
      useFactory: (presence: PresenceService, pubSub: any) => ({
        subscriptions: {
          "graphql-ws": {
            onConnect: async (ctx) => {
              const p = ctx.connectionParams as any;
              const code = p?.code;
              const guestId = p?.guestId;

              // Если клиент не передал параметры — просто не трогаем presence
              if (!code || !guestId) return;

              // Сохраним для onDisconnect
              (ctx.extra as any).lt = { code, guestId };

              const onlineGuestIds = await presence.touch(code, guestId);

              await pubSub.publish("PRESENCE_UPDATED", {
                presenceUpdated: { code, state: { code, onlineGuestIds } },
              });
            },

            onDisconnect: async (ctx) => {
              const lt = (ctx.extra as any)?.lt;
              if (!lt) return;

              const onlineGuestIds = await presence.markOffline(lt.code, lt.guestId);

              await pubSub.publish("PRESENCE_UPDATED", {
                presenceUpdated: {
                  code: lt.code,
                  state: { code: lt.code, onlineGuestIds },
                },
              });
            },
          },
          "subscriptions-transport-ws": true,
        },

        autoSchemaFile: join(process.cwd(), "apps/server/src/schema.gql"),
        playground: true,
        sortSchema: true,
      }),
    }),
    ScheduleModule.forRoot(),
    RoomsModule,
    QueueModule,
    RedisModule,
    PlaybackModule,
    RealtimeModule,
    PresenceModule,
    YoutubeModule,
    ChatModule,
    ReactionsModule,
    RecapModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
