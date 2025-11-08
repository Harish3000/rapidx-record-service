import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { ServiceRecord } from './record.entity';
import { CreateRecordInput } from './create-record.input';
import { UpdateRecordInput } from './update-record.input';

@Injectable()
export class RecordService {
  constructor(
    @InjectRepository(ServiceRecord)
    private recordRepository: Repository<ServiceRecord>,
  ) {}

  create(createRecordInput: CreateRecordInput): Promise<ServiceRecord> {
    const newRecord = this.recordRepository.create(createRecordInput);
    return this.recordRepository.save(newRecord);
  }

  findAll(): Promise<ServiceRecord[]> {
    return this.recordRepository.find();
  }
  
  findByVin(vin: string): Promise<ServiceRecord[]> {
    return this.recordRepository.find({ where: { vin } });
  }

  findByVins(vins: string[]): Promise<ServiceRecord[]> {
    if (vins.length === 0) {
      return Promise.resolve([]);
    }
    return this.recordRepository.find({
      where: {
        vin: In(vins),
      },
    });
  }

  async update(id: string, updateRecordInput: UpdateRecordInput): Promise<ServiceRecord> {
    const existingRecord = await this.recordRepository.findOneBy({ id });
    if (!existingRecord) {
      throw new NotFoundException(`Service Record with ID "${id}" not found.`);
    }
    
    this.recordRepository.merge(existingRecord, updateRecordInput);
    return this.recordRepository.save(existingRecord);
  }

  async remove(id: string): Promise<any> {
    const result = await this.recordRepository.delete(id);
    if (result.affected === 0) {
        throw new NotFoundException(`Service Record with ID "${id}" not found.`);
    }
    return result;
  }
}