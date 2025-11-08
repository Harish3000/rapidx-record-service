import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ServiceRecord } from './record.entity';
import { RecordService } from './record.service';
import { CreateRecordInput } from './create-record.input';
import { UpdateRecordInput } from './update-record.input';

@Resolver(() => ServiceRecord)
export class RecordResolver {
  constructor(private readonly recordService: RecordService) {}

  @Mutation(() => ServiceRecord)
  createServiceRecord(@Args('createRecordInput') createRecordInput: CreateRecordInput) {
    return this.recordService.create(createRecordInput);
  }

  @Query(() => [ServiceRecord], { name: 'serviceRecords' })
  findAll() {
    return this.recordService.findAll();
  }

  @Query(() => [ServiceRecord], { name: 'serviceRecordsByVin' })
  findByVin(@Args('vin', { type: () => String }) vin: string) {
    return this.recordService.findByVin(vin);
  }

  @Mutation(() => ServiceRecord)
  updateServiceRecord(
    @Args('id', { type: () => String }) id: string,
    @Args('updateRecordInput') updateRecordInput: UpdateRecordInput,
  ) {
    return this.recordService.update(id, updateRecordInput);
  }

  @Mutation(() => Boolean)
  async removeServiceRecord(@Args('id', { type: () => String }) id: string) {
    await this.recordService.remove(id);
    return true;
  }
}