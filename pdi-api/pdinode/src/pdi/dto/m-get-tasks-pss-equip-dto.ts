import {
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class MGetTasksPssEquip {
  @IsString()
  @IsNotEmpty()
  FromDate: string;

  @IsString()
  @IsNotEmpty()
  ToDate: string;

  @IsString()
  
  Pss: string;

  @IsString()
  
  EquipmentID: string;

  @IsString()
  @IsNotEmpty()
  Discom: string;
}