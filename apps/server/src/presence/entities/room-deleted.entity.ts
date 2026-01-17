import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class RoomDeletedEvent {
  @Field()
  code!: string;

  @Field()
  reason!: string;
}
