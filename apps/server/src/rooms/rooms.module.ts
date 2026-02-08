import { Module } from "@nestjs/common";
import { RoomsService } from "./rooms.service";
import { RoomsResolver } from "./rooms.resolver";
import { PlaybackService } from "src/playback/playback.service";
import { PlaybackModule } from "src/playback/playback.module";
import { PresenceModule } from "src/presence/presence.module";
import { RoomStateResolver } from "./room-state.resolver";
import { ChatModule } from "src/chat/chat.module";

@Module({
  imports: [PlaybackModule, PresenceModule, ChatModule],
  providers: [RoomsResolver, RoomsService, RoomStateResolver],
  exports: [RoomsService],
})
export class RoomsModule {}
