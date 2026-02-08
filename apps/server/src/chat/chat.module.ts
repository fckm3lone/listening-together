import { Module } from "@nestjs/common";
import { ChatService } from "./chat.service";
import { ChatResolver } from "./chat.resolver";
import { PrismaModule } from "src/prisma/prisma.module";
import { RealtimeModule } from "src/realtime/realtime.module";

@Module({
  imports: [PrismaModule, RealtimeModule],
  providers: [ChatResolver, ChatService],
  exports: [ChatService],
})
export class ChatModule {}
