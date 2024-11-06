//import { IsString, , , MinLength,  } from 'class-validator';
import { IsString, MinLength, IsNotEmpty, IsEmail, IsInt, Min, Max, IsOptional, IsIn, IsDateString, IsArray, ValidateNested, ArrayMinSize, ArrayMaxSize } from 'class-validator';
//import { Type } from 'class-transformer';

export class CreateUserDto {
  
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  username: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsString()
  street?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  postalCode?: string;

  @IsOptional()
  @IsString()
  country?: string;
}
