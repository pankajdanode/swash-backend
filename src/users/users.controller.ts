import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Query, Request} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserService } from './users.service';
import { User} from '../common/schemas/user.schema';
import { CreateUserDto } from '../common/dtos/create-user.dto';
import { UpdateUserDto } from '../common/dtos//update-user.dto';
import { UserResponseDto } from '../common/dtos/user-response.dto';
import { MailService } from '../mail/mail.service';
import { ConfigService } from '@nestjs/config';

@Controller('user')
//@UseInterceptors(ClassSerializerInterceptor)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly  mailService: MailService,
    private readonly configService: ConfigService
  ) {

  }

  // Used To get Logged in user details
  @UseGuards(AuthGuard('jwt')) // Protect this route with JWT guard
  @Get("profile")
  getUserDetails(@Request() req) {
    const userID = req.user.userId;
    return this.userService.getUserById(userID);
  }
  
  /* @UseGuards(AuthGuard('jwt'))
  @Get('user-details')
  getUserProfile(@Query('username') username: string) {
    return this.userService.getUserDetailByUsername(username);
  } */  

  /*@Post()
  registerUser(@Body() createUserDto: CreateUserDto) {    
    return this.userService.create(createUserDto);
  }*/

  @Post('register')
  async create(@Body() createUserDto: CreateUserDto): Promise<any> {
    //return this.userService.create(createUserDto);
    const createdUser = await this.userService.create(createUserDto);
    //return createdUser.id;
    const user = await this.userService.getUserById(createdUser.id);
    //return user; 
    const verificationToken = 'dsfs7d873845huihui';//user.verificationToken;
    // Generate a verification URL
    const verificationUrl = this.configService.get<string>('APP_URL_BACKEND')+`/user/verify-email?token=${verificationToken}`;   
    await this.mailService.sendVerificationEmail(createdUser, verificationUrl);
    //return new UserResponseDto(user); 
    return { message: 'Registration successful! Please check your email to verify your account.' };
  }

  @Get('verify-email')
  getVerifyEmail(@Query('token') token: string) {
    return this.userService.userVerifyEmail(token);
  }

  /*async create(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.userService.create(createUserDto);
    return plainToInstance(UserResponseDto, user); // Format response
  }*/

  /* @Get()
  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.userService.findAll();
    return users.map(user => plainToInstance(UserResponseDto, user));
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<UserResponseDto> {
    const user = await this.userService.findOne(id);
    return plainToInstance(UserResponseDto, user);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.userService.update(id, updateUserDto);
    return plainToInstance(UserResponseDto, user);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.userService.delete(id);
  } */

}