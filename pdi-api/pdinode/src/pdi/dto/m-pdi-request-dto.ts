import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { MCheckListDetailsDto } from './m-checklist-details-dto';


export class MPdiRequestDto {
  @IsString()
  @IsNotEmpty()
  Status: string;

  @IsString()
  @IsNotEmpty()
  TaskNo: string;

  @IsString()
  @IsNotEmpty()
  GSSpss_cd: string;

  @IsString()
  @IsNotEmpty()
  equipment_type_id: string;

  @IsString()
  @IsNotEmpty()
  equipment_id: string;

  @IsString()
  @IsNotEmpty()
  EquipmentStatus: string;

  @IsString()
  @IsNotEmpty()
  inserted_on: string;

  @IsString()
  @IsNotEmpty()
  discom: string;

  @IsString()
  @IsNotEmpty()
  inserted_by: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MCheckListDetailsDto)
  ChecklistData: MCheckListDetailsDto[];
}
