import { ObjectType, Field, Directive } from '@nestjs/graphql';
import { ServiceRecord } from '../record/record.entity';

@ObjectType()
@Directive('@key(fields: "vin")')
@Directive('@extends')
export class Vehicle {
  @Field(() => String)
  @Directive('@external')
  vin: string;

  @Field(() => [ServiceRecord])
  serviceRecords?: ServiceRecord[];
}