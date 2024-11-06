import { IsString, IsNotEmpty, IsOptional, IsEmail, MinLength } from 'class-validator';

export class UpdateContactDto {
  
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  message?: string;

}
