import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateMemberProfileInput {
  @Field()
  code!: string;

  @Field()
  guestId!: string;

  @Field()
  nickname!: string;

  @Field({ nullable: true })
  title?: string;

  @Field()
  avatar!: string;
}
