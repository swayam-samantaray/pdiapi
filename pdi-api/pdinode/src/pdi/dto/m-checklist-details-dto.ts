import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class MCheckListDetailsDto {
  @IsString()
  @IsNotEmpty()
  checklist_id: string;

  @IsString()
  @IsNotEmpty()
  option_id: string;

  @IsOptional()
  @IsString()
  remarks?: string;

  @IsString()
  @IsNotEmpty()
  TaskNo: string;

  @IsString()
  @IsNotEmpty()
  is_abnormal: string;
}