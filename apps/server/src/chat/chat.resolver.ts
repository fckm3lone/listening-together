import { Resolver, Query, Mutation, Args, Int, Subscription } from "@nestjs/graphql";
import { ChatService } from "./chat.service";
import { ChatMessage } from "./entities/chat-message.entity";
import { Inject } from "@nestjs/common";
import { PUB_SUB } from "src/realtime/pubsub.provider";
import { ChatMessagesInput } from "./dto/chat-messages.input";
import { SendMessageInput } from "./dto/send-message.input";

const CHAT_MESSAGE_ADDED = "CHAT_MESSAGE_ADDED";

@Resolver(() => ChatMessage)
export class ChatResolver {
  constructor(
    private readonly chat: ChatService,
    @Inject(PUB_SUB) private readonly pubSub: any,
  ) {}

  @Subscription(() => ChatMessage, {
    filter: (payload, variables) => payload.messageAdded.code === variables.code,
    resolve: (payload) => ({
      ...payload.messageAdded,
      createdAt: new Date(payload.messageAdded.createdAt),
    }),
  })
  messageAdded(@Args("code") code: string) {
    return this.pubSub.asyncIterableIterator(CHAT_MESSAGE_ADDED);
  }

  @Query(() => [ChatMessage])
  chatMessages(@Args("input") input: ChatMessagesInput) {
    return this.chat.getMessages(input.code, input.limit, input.before ?? undefined);
  }

  @Mutation(() => ChatMessage)
  async sendMessage(@Args("input") input: SendMessageInput) {
    const msg = await this.chat.sendMessage(input.code, input.text, input.guestId);
    await this.pubSub.publish(CHAT_MESSAGE_ADDED, { messageAdded: msg });

    return msg;
  }
}
