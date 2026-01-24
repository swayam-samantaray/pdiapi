import {
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class MChangePass {
  @IsString()
  @IsNotEmpty()
  Login_srlno: string;

  @IsString()
  @IsNotEmpty()
  NewPassword: string;
}