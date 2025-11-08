import { IsArray, IsString, IsNotEmpty } from 'class-validator';

export class FindRecordsByVinsDto {
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  vins: string[];
}