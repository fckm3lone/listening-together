import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class ReportTrackEndedInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  trackId!: string;
}
