import { Module } from '@nestjs/common';
import { VehicleResolver } from './vehicle.resolver';
import { RecordModule } from '../record/record.module';

@Module({
  imports: [RecordModule],
  providers: [VehicleResolver],
})
export class VehicleModule {}