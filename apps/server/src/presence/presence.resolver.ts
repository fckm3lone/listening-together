import { Resolver, Query, Mutation, Args, Subscription } from "@nestjs/graphql";
import { PresenceService } from "./presence.service";
import { Inject } from "@nestjs/common";
import { PUB_SUB } from "../realtime/pubsub.provider";
import { PresenceState } from "./entities/presence-state.entity";
import { PresenceHeartbeatInput } from "./dto/presence-heartbeat.input";
import { RoomDeletedEvent } from "./entities/room-deleted.entity";

import { LeavePresenceInput } from "./dto/leave-presence";

import { ChatService } from "src/chat/chat.service";
import { MarkOfflineInput } from "./dto/mark-offline.input";

@Resolver(() => PresenceState)
export class PresenceResolver {
  constructor(
    private readonly presenceService: PresenceService,
    private readonly chat: ChatService,
    @Inject(PUB_SUB) private readonly pubSub: any,
  ) {}

  @Subscription(() => PresenceState, {
    filter: (payload, variables) =>
      payload?.presenceUpdated?.code === variables.code,
    resolve: (payload) => payload.presenceUpdated.state,
  })
  presenceUpdated(@Args("code") code: string) {
    return this.pubSub.asyncIterableIterator("PRESENCE_UPDATED");
  }

  @Subscription(() => RoomDeletedEvent, {
    filter: (payload, variables) => payload?.roomDeleted?.code === variables.code,
    resolve: (payload) => payload.roomDeleted.event,
  })
  roomDeleted(@Args("code") code: string) {
    return this.pubSub.asyncIterableIterator("ROOM_DELETED");
  }

  @Query(() => PresenceState)
  async roomPresence(@Args("code") code: string) {
    const onlineGuestIds = await this.presenceService.getOnlineGuestIds(code);
    return { code, onlineGuestIds };
  }

  @Mutation(() => PresenceState, { nullable: true })
  async leavePresence(@Args("input") input: LeavePresenceInput) {
    const state = await this.presenceService.leaveRoom(input.code, input.guestId);

    await this.pubSub.publish("PRESENCE_UPDATED", {
      presenceUpdated: { code: input.code, state },
    });

    const leaveMsg = await this.chat.addSystemMessage({
      code: input.code,
      type: "Leave",
      text: "leaved the room",
      meta: {
        nickname: input.nickname,
        avatar: input.avatar,
        title: input.title ?? null,
      },
    });

    await this.pubSub.publish("CHAT_MESSAGE_ADDED", { messageAdded: leaveMsg });

    return { code: input.code, onlineGuestIds: state };
  }

  @Mutation(() => PresenceState, { nullable: true })
  async markOffline(@Args("input") input: MarkOfflineInput) {
    const onlineGuestIds = await this.presenceService.markOffline(
      input.code,
      input.guestId,
    );

    await this.pubSub.publish("PRESENCE_UPDATED", {
      presenceUpdated: {
        code: input.code,
        state: { code: input.code, onlineGuestIds },
      },
    });

    return { code: input.code, onlineGuestIds };
  }

  @Mutation(() => PresenceState, { nullable: true })
  async presenceHeartbeat(@Args("input") input: PresenceHeartbeatInput) {
    const state = await this.presenceService.presenceHeartbeat(
      input.code,
      input.guestId,
    );
    if (!state) return null;

    await this.pubSub.publish("PRESENCE_UPDATED", {
      presenceUpdated: { code: input.code, state },
    });
    return state;
  }
}
