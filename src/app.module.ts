import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule} from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ContactsModule } from './contacts/contacts.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes ConfigModule global
      //envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      envFilePath: `.env${process.env.NODE_ENV ? `.${process.env.NODE_ENV}` : 'development'}`,
      //envFilePath: `.env${process.env.NODE_ENV ? `.${process.env.NODE_ENV}` : ''}`,
    }),    
    MongooseModule.forRoot(process.env.MONGO_CONNECTION_URI),
    UserModule,
    AuthModule,
    ContactsModule
  ],
  controllers: [AppController],
  providers: [AppService],
  
})
export class AppModule {}
