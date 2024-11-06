import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../users/user.schema';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from '../strategy/constants';
import { UserService } from '../users/users.service';
import { HashService } from '../users/hash.service';
import { LocalStrategy } from '../strategy/local.strategy';
//import { JwtStrategy } from '../strategy/jwt.strategy';

@Module({
  imports: [
   MongooseModule.forFeature([{
      name: User.name,
      schema: UserSchema
    }]),
   JwtModule.register({
      secret: jwtConstants.secret, // Replace with a strong secret
      signOptions: {
        expiresIn: '60d' // Token expiry time
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, UserService, LocalStrategy, HashService],
})
export class AuthModule {}