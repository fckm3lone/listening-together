import { Resolver, Query, Args, Int } from "@nestjs/graphql";
import { RecapService } from "./recap.service";
import { RoomRecap } from "./entities/recap.entity";

@Resolver(() => RoomRecap)
export class RecapResolver {
  constructor(private readonly recap: RecapService) {}

  @Query(() => RoomRecap)
  roomRecap(
    @Args("code") code: string,
    @Args("bestTracksLimit", { type: () => Int, nullable: true })
    bestTracksLimit?: number,
    @Args("momentsPerTrack", { type: () => Int, nullable: true })
    momentsPerTrack?: number,
  ) {
    return this.recap.getRoomRecap(code, { bestTracksLimit, momentsPerTrack });
  }
}
