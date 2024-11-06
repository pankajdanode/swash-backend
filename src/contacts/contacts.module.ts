import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ContactSchema} from './contact.schema';
import { ContactsService } from './contacts.service';
import { MailModule } from '../mail/mail.module';
import { ContactsController } from './contacts.controller';

//import { Contact, ContactSchema} from './swashinfo.schema';



@Module({
  imports: [
    MongooseModule.forFeature([{
      name: 'Contact',
      schema: ContactSchema
    }]),
    MailModule
    //MailModule    
   
  ],
  controllers: [ContactsController],
  providers: [ContactsService ],
})
export class ContactsModule {}