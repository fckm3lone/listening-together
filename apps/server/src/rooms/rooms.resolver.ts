import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { RoomsService } from './rooms.service';
import { Room } from './entities/room.entity';
import { CreateRoomInput } from './dto/create-room.input';
import { JoinRoomInput } from './dto/join-room.input';
import { PlaybackService } from '../playback/playback.service';
import { PlaybackState } from '../playback/entities/playback-state.entity';

@Resolver(() => Room)
export class RoomsResolver {
  constructor(
    private readonly rooms: RoomsService,
    private readonly playbackService: PlaybackService,
  ) {}

  @ResolveField(() => PlaybackState, { nullable: true })
  playback(@Parent() room: Room) {
    return this.playbackService.getPlayback(room.code);
  }

  @Mutation(() => Room)
  createRoom(@Args('input') input: CreateRoomInput) {
    return this.rooms.createRoom(input.guestId, input.nickname);
  }

  @Mutation(() => Room)
  joinRoom(@Args('input') input: JoinRoomInput) {
    return this.rooms.joinRoom(input.code, input.guestId, input.nickname);
  }

  @Query(() => Room)
  room(@Args('code') code: string) {
    return this.rooms.getRoom(code);
  }
}
