import { Exclude, Expose } from 'class-transformer';

export class UserResponseDto {
  
  @Exclude()
  password: string; // Exclude password from the response

  @Expose()
  name: string;
  
  @Expose()
  username: string;

  @Expose()
  email: string;
  

  @Expose()
  isAdmin: boolean;  

  @Expose()
  createdAt: Date;

  @Expose()
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  
  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}
