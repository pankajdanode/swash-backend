import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Query, Request} from '@nestjs/common';
import { ContactsService } from './contacts.service';
//import { Contact} from './contact.schema';
import { CreateContactDto } from '../common/dtos/contacts/create-contact.dto';
//import { UpdateContactDto } from '../common/dtos/swashinfo/update-contact.dto';
//import { ResponseContactDto } from '../common/dtos/swashinfo/response-contact.dto';
import { PaginationDTO } from '../common/dtos/contacts/pagination.dto';
import { MailService } from '../mail/mail.service';
//import { join } from 'path';

@Controller('contacts')
//@UseInterceptors(ClassSerializerInterceptor)
export class ContactsController {
  constructor(
    private readonly contactsService: ContactsService, 
    private readonly  mailService: MailService) 
    {

    }

  
  @Post('create')
  async create(@Body() createContactDto: CreateContactDto) {    
    const createdContact = await this.contactsService.create(createContactDto);    
    if(createdContact){
      //console.log(join(__dirname, 'templates')); ;
      await this.mailService.contactWelcomeEmail(createdContact);  
      await this.mailService.contactToAdminEmail(createdContact);
      return { status: true, message: 'Contact details has been submitted successfully!' };
       /* return {   
        id: createdContact.id,     
        name: createdContact.name,
        email: createdContact.email,
        phone: createdContact.phone,
        message: createdContact.message,
        createdAt: createdContact.createdAt,
        //updatedAt: createdContact.updatedAt,
      }; */
    }
  }

  // Get paginated contacts
  @Get('list')
  async getAllContacts(@Query() paginationDTO: PaginationDTO) {
    const defaultPage = 1;
    const defaultLimit = 10;

    // If page or limit are not provided, set default values
    const page = paginationDTO.page ? parseInt(paginationDTO.page.toString(), 10) : defaultPage;
    const limit = paginationDTO.limit ? parseInt(paginationDTO.limit.toString(), 10) : defaultLimit;

    return this.contactsService.getAllContacts({ page, limit });
  }
  
  @Get(':id')
  async getcontact(@Param('id') id: string): Promise<any> {    
    const contact = await this.contactsService.getContactById(id);
    //return contact;
    //return new ContactResponseDto(contact);     
     if(contact){
      //contact new ResponseContactDto(contact); 
      return {   
        id: contact._id,     
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        message: contact.message,
        createdAt: contact.createdAt,
      };
    }
    //return createdContact;
  }
  
  // Endpoint to delete a contact by ID or delete all
  @Delete('delete/:id')
  async deleteContact(@Param('id') id: string) {
    return this.contactsService.deleteContacts(id);
  }

  

}