import { Module } from "@nestjs/common";
import { PresenceService } from "./presence.service";
import { PresenceResolver } from "./presence.resolver";
import { PresenceCleanup } from "./presense.cleanup";
import { ChatModule } from "src/chat/chat.module";

@Module({
  imports: [ChatModule],
  providers: [PresenceResolver, PresenceService, PresenceCleanup],
  exports: [PresenceService],
})
export class PresenceModule {}
