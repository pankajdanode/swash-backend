import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class HashService {

  // Number of rounds for bcrypt hashing (recommended: 10-12)
  private readonly saltRounds = 10;

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.saltRounds);    
    return await bcrypt.hash(password, salt);    
  }

  async comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  /* async comparePassword(password: string, hash) {
    return await bcrypt.compare(password, hash)
  } */
}