import { Controller, Post, Body, ValidationPipe, Logger } from '@nestjs/common';
import { RecordService } from './record.service';
import { FindRecordsByVinsDto } from '../dto/find-records-by-vins.dto';
import { ServiceRecord } from './record.entity';

@Controller('internal/records')
export class InternalRecordController {
  private readonly logger = new Logger(InternalRecordController.name);

  constructor(private readonly recordService: RecordService) {}

  @Post('by-vins')
  async findByVins(
    @Body(new ValidationPipe()) findRecordsByVinsDto: FindRecordsByVinsDto,
  ): Promise<ServiceRecord[]> {
    this.logger.log(`Received batch request for ${findRecordsByVinsDto.vins.length} VINs.`);
    return this.recordService.findByVins(findRecordsByVinsDto.vins);
  }
}