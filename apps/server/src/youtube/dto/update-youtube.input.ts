import { CreateYoutubeInput } from './create-youtube.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateYoutubeInput extends PartialType(CreateYoutubeInput) {
  @Field(() => Int)
  id: number;
}
