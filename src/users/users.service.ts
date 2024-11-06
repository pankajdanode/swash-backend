import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HashService } from './hash.service';
//import { User, UserDocument} from './user.schema';
import { User} from '../common/schemas/user.schema';
import { CreateUserDto } from '../common/dtos/create-user.dto';
import { UpdateUserDto } from '../common/dtos/update-user.dto';
import { UserResponseDto } from '../common/dtos/user-response.dto';
import { plainToInstance } from 'class-transformer';
import { MailService } from '../mail/mail.service';

@Injectable()
export class UserService {

  constructor(@InjectModel('User') private userModel: Model<User> , private hashService: HashService) {}
    
  //async registerUser(createUserDto: CreateUserDto) {
  /* async create(createUserDto: CreateUserDto): Promise<User> {
    // validate DTO
    const createUser = new this.userModel(createUserDto);
    // check if user exists
    const user = await this.getUserByUsername(createUser.username);
    //return user;
    if (user) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'Email is already registered.',
        error: 'Bad Request',
        additionalInfo: 'Email '+user.username+' is already registered with us. Please registerd with other email id.'
      });
    }
    // Hash Password
    createUser.password = await this.hashService.hashPassword(createUser.password); 
    return createUser.save();
  }*/

    async create(createUserDto: CreateUserDto){

      const createdUser = new this.userModel(createUserDto);
        // check if user exists
      const user = await this.getUserByUsername(createdUser.username);
      //return user;
      if (user) {
        throw new BadRequestException({
          statusCode: 400,
          message: 'Email is already registered.',
          error: 'Bad Request',
          additionalInfo: 'Email '+user.username+' is already registered with us. Please registerd with other email id.'
        });
      }
      // Hash Password
      createdUser.password = await this.hashService.hashPassword(createdUser.password);
      return createdUser.save(); // Return raw user, formatted in the controller
      //return plainToInstance(UserResponseDto, createdUser.save()); // Convert to UserResponseDto
    }


    async userVerifyEmail(token: string){

      // check if user exists
      const user = await this.getUserByToken(token);
      //return user;
      if (!user) {
        throw new BadRequestException({
          statusCode: 400,
          message: 'Invalid or wrong token.',
          error: 'Bad Request',
          //additionalInfo: 'Invalid or wrong token. Please re-verify your email address or contact with admin.'
        });
      }     
    }

  
    /* async findOne(id: string): Promise<UserResponseDto> {
      const user = await this.userModel.findById(id).exec();
      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }
      return plainToInstance(UserResponseDto, user); // Convert to UserResponseDto
    }
  
    async update(id: string, updateUserDto: UpdateUserDto): Promise<UserResponseDto> {
      const updatedUser = await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).exec();
      if (!updatedUser) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }
      return plainToInstance(UserResponseDto, updatedUser); // Convert to UserResponseDto
    }
  
    async findAll(): Promise<UserResponseDto[]> {
      const users = await this.userModel.find().exec();
      return users.map(user => plainToInstance(UserResponseDto, user)); // Convert each user to UserResponseDto
    }

  async delete(id: string): Promise<void> {
    const result = await this.userModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
  } */

  async getUserByUsername(username: string) {
    return this.userModel.findOne({username}).exec();
  }

  async getUserByToken(token: string) {
    return this.userModel.findOne({token}).exec();
  }
  
  async getUserDetailByUsername(username: string) {
    // check if user exists
    const user = await this.userModel.findOne({username}).exec();   
    if (!user) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'User Not Found.',
        error: 'Bad Request',        
      });
    }
    return user;
  }

  
  async getUserById(id: string): Promise<User> {
    const user = await this.userModel.findById(id).exec();
    if (!user) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'User Not Found.',
        error: 'Bad Request',        
      });
    }
    return user;
  }

}