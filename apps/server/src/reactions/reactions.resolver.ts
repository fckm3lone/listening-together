import { Resolver, Query, Mutation, Args, Int, Subscription } from "@nestjs/graphql";
import { ReactionsService } from "./reactions.service";
import { Moment, ReactionEvent } from "./entities/reaction.entity";
import { Inject } from "@nestjs/common";
import { PUB_SUB } from "src/realtime/pubsub.provider";
import { SendReactionInput } from "./dto/send-reaction.input";
import { REACTION_ADDED } from "./reactions.events";
import { ChatService } from "src/chat/chat.service";
import { RedisService } from "src/redis/redis.service";

@Resolver()
export class ReactionsResolver {
  constructor(
    private readonly reacts: ReactionsService,
    private readonly chat: ChatService,
    private readonly redis: RedisService,
    @Inject(PUB_SUB) private readonly pub_sub: any,
  ) {}

  @Query(() => [ReactionEvent])
  reactions(
    @Args("code") code: string,
    @Args("trackId") trackId: string,
    @Args("limit", { nullable: true }) limit?: number,
  ) {
    return this.reacts.getReactions(code, trackId, limit ?? 300);
  }

  @Query(() => [Moment])
  moments(
    @Args("code") code: string,
    @Args("trackId") trackId: string,
    @Args("limitBuckets", { nullable: true }) limitBuckets?: number,
  ) {
    return this.reacts.getMoments(code, trackId, limitBuckets ?? 80);
  }

  @Mutation(() => ReactionEvent)
  async sendReaction(@Args("input") input: SendReactionInput) {
    const ev = await this.reacts.sendReaction(
      input.code,
      input.guestId,
      input.trackId,
      input.trackPosMs,
      input.emoji,
      input.clientEventId,
    );

    await this.pub_sub.publish(REACTION_ADDED, {
      reactionAdded: { code: input.code, trackId: input.trackId, event: ev },
    });

    // Anti-spam for chat: suppress duplicate same-emoji reactions from the same user
    // within a short window. Different emojis still post normally.
    const spamWindowSec = 5;
    const spamKey = `room:${input.code}:chatreact:${input.guestId}:${input.trackId}:${input.emoji}`;

    // SET NX EX -> returns 'OK' only if key did not exist
    const ok = await this.redis.raw().set(spamKey, "1", "EX", spamWindowSec, "NX");

    if (ok) {
      const reactMsg = await this.chat.addSystemMessage({
        code: input.code,
        guestId: input.guestId,
        type: "Reaction",
        text: "reacted",
        meta: {
          emoji: input.emoji,
          trackId: input.trackId,
          trackPosMs: input.trackPosMs,
        },
      });

      await this.pub_sub.publish("CHAT_MESSAGE_ADDED", { messageAdded: reactMsg });
    }

    return ev;
  }

  @Subscription(() => ReactionEvent, {
    filter: (payload, variables) =>
      payload.reactionAdded.code === variables.code &&
      payload.reactionAdded.trackId === variables.trackId,
    resolve: (payload) => payload.reactionAdded.event,
  })
  reactionAdded(@Args("code") code: string, @Args("trackId") trackId: string) {
    return this.pub_sub.asyncIterableIterator(REACTION_ADDED);
  }
}
