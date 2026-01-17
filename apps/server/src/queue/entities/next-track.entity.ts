import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class NextTrack {
  @Field({ nullable: true })
  trackId?: string;

  @Field({ nullable: true })
  selectedByGuestId?: string;

  @Field()
  reason!: string; // "OK" | "QUEUE_EMPTY"
}
