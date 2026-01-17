import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class NextAndSetTrackInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field({ defaultValue: true })
  autoPlay!: boolean;
}
