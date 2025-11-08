import { InputType, PartialType } from '@nestjs/graphql';
import { CreateRecordInput } from './create-record.input';

@InputType()
export class UpdateRecordInput extends PartialType(CreateRecordInput) {}