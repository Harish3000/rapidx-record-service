import { InputType, Field, Float } from '@nestjs/graphql';

@InputType()
export class CreateRecordInput {
  @Field()
  vin: string;

  @Field()
  serviceDate: Date;

  @Field()
  description: string;

  @Field(() => Float)
  cost: number;
}