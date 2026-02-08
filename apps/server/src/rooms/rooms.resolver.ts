import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
  Subscription,
} from "@nestjs/graphql";
import { RoomsService } from "./rooms.service";
import { Room } from "./entities/room.entity";
import { CreateRoomInput } from "./dto/create-room.input";
import { JoinRoomInput } from "./dto/join-room.input";
import { PlaybackService } from "../playback/playback.service";
import { PlaybackState } from "../playback/entities/playback-state.entity";
import Commander from "ioredis/built/utils/Commander";
import { Inject } from "@nestjs/common";
import { PUB_SUB } from "src/realtime/pubsub.provider";
import { UpdateMemberProfileInput } from "./dto/update-member-profile.input";
import { ChatService } from "src/chat/chat.service";

@Resolver(() => Room)
export class RoomsResolver {
  constructor(
    private readonly rooms: RoomsService,
    private readonly chat: ChatService,
    private readonly playbackService: PlaybackService,
    @Inject(PUB_SUB) private readonly pubSub: any,
  ) {}

  @ResolveField(() => PlaybackState, { nullable: true })
  playback(@Parent() room: Room) {
    return this.playbackService.getPlayback(room.code);
  }

  @Subscription(() => Room, {
    filter: (payload, variables) => payload.roomUpdated.code === variables.code,
    resolve: (payload) => {
      const room = payload.roomUpdated.room;
      if (!room?.members) return room;
      return {
        ...room,
        members: room.members.map((member) => ({
          ...member,
          joinedAt:
            member.joinedAt instanceof Date
              ? member.joinedAt
              : new Date(member.joinedAt),
        })),
      };
    },
  })
  roomUpdated(@Args("code") code: string) {
    return this.pubSub.asyncIterableIterator("ROOM_UPDATED");
  }

  @Mutation(() => Room)
  async updateMemberProfile(@Args("input") input: UpdateMemberProfileInput) {
    const room = await this.rooms.updateMemberProfile(input.code, input.guestId, {
      nickname: input.nickname,
      title: input.title,
      avatar: input.avatar,
    });

    await this.pubSub.publish("ROOM_UPDATED", {
      roomUpdated: { code: input.code, room },
    });

    return room;
  }

  @Mutation(() => Room)
  async createRoom(@Args("input") input: CreateRoomInput) {
    const room = await this.rooms.createRoom(
      input.guestId,
      input.nickname,
      input.avatar,
      input.title,
    );

    return room;
  }

  @Mutation(() => Room)
  async joinRoom(@Args("input") input: JoinRoomInput) {
    const result = await this.rooms.joinRoom(
      input.code,
      input.guestId,
      input.nickname,
      input.avatar,
      input.title,
    );

    if (!result.already) {
      const joinMsg = await this.chat.addSystemMessage({
        code: input.code,
        type: "Join",
        text: "joined the room",
        meta: {
          nickname: input.nickname,
          avatar: input.avatar,
          title: input.title ?? null,
        },
      });

      await this.pubSub.publish("CHAT_MESSAGE_ADDED", { messageAdded: joinMsg });
    }

    await this.pubSub.publish("ROOM_UPDATED", {
      roomUpdated: { code: input.code, room: result.room },
    });

    return result.room;
  }

  @Query(() => Room)
  room(@Args("code") code: string) {
    return this.rooms.getRoom(code);
  }
}
