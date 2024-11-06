import { Exclude, Expose } from 'class-transformer';

export class ResponseContactDto { 
  
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  email: string;  

  @Expose()
  phone: string; 
  
  @Expose()
  message: string;

  @Expose()
  createdAt: Date;
  
  constructor(partial: Partial<ResponseContactDto>) {
    Object.assign(this, partial);
  }
}
