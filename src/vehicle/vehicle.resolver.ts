import { Parent, ResolveField, Resolver, Info } from '@nestjs/graphql';
import { RecordService } from '../record/record.service';
import { ServiceRecord } from '../record/record.entity';
import { Vehicle } from './vehicle.entity';
import { Logger } from '@nestjs/common';
import type { GraphQLResolveInfo } from 'graphql'; 
import { fieldsList } from 'graphql-fields-list';

@Resolver(() => Vehicle)
export class VehicleResolver {
  private readonly logger = new Logger(VehicleResolver.name);

  constructor(private readonly recordService: RecordService) {}
  
  @ResolveField('serviceRecords', () => [ServiceRecord])
  public getServiceRecords(
    @Parent() vehicle: Vehicle,
    @Info() info: GraphQLResolveInfo,
  ): Promise<ServiceRecord[]> {
    const requestedFields = fieldsList(info);
    this.logger.log(`Resolving serviceRecords for VIN: ${vehicle.vin}. Client requested fields: [${requestedFields.join(', ')}]`);

    return this.recordService.findByVin(vehicle.vin);
  }
}