import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class TAuthenticateUser {
  @IsString()
  @IsNotEmpty()
  LoginID: string;

  @IsString()
  @IsNotEmpty()
  Password: string;


  @IsString()
  @IsNotEmpty()
  Discom: string;
}