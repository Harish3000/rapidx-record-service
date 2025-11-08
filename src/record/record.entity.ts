import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
@Entity()
export class ServiceRecord {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  vin: string;

  @Field()
  @Column()
  serviceDate: Date;

  @Field()
  @Column()
  description: string;

  @Field(() => Float)
  @Column('decimal')
  cost: number;
}