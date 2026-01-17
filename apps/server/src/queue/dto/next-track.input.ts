import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class NextTrackInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;
}
