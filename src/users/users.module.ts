import { Module } from '@nestjs/common';
import { UserService } from './users.service';
import { UserController } from './users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema} from '../common/schemas/user.schema';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from '../strategy/constants';
import { HashService } from './hash.service';
import { AuthService } from '../auth/auth.service';
import { JwtStrategy } from '../strategy/jwt.strategy';
import { LocalStrategy } from '../strategy/local.strategy';
import { MailModule } from '../mail/mail.module';

@Module({
  imports: [
   MongooseModule.forFeature([{
      name: 'User',
      schema: UserSchema
    }]),
   JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: {
        expiresIn: '60d'
      },
    }),
    MailModule
  ],
  controllers: [UserController],
  providers: [UserService, HashService, AuthService, JwtStrategy, LocalStrategy],
})
export class UserModule {}