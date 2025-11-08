import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServiceRecord } from './record.entity';
import { RecordService } from './record.service';
import { RecordResolver } from './record.resolver';
import { InternalRecordController } from './internal.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ServiceRecord])],
  providers: [RecordResolver, RecordService],
  controllers: [InternalRecordController],
  exports: [RecordService],
})
export class RecordModule {}