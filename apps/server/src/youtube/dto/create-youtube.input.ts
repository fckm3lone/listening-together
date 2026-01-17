import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateYoutubeInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
