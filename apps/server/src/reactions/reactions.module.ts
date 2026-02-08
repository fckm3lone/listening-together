import { Module } from "@nestjs/common";
import { ReactionsService } from "./reactions.service";
import { ReactionsResolver } from "./reactions.resolver";
import { ChatModule } from "src/chat/chat.module";

@Module({
  imports: [ChatModule],
  providers: [ReactionsResolver, ReactionsService],
})
export class ReactionsModule {}
