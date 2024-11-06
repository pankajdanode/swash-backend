
import { IsString, MinLength, IsNotEmpty, IsEmail, IsDate, Length} from 'class-validator';
import { Type } from 'class-transformer';


export class CreateContactDto {
  
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  @Length(10, 15)
  phone: string;

  @IsNotEmpty()
  @IsString()
  message: string;

  //@IsDate()
  createdAt: Date;

  
}
