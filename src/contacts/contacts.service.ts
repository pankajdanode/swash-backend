import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { Contact, ContactDocument} from './contact.schema';
import { CreateContactDto } from '../common/dtos/contacts/create-contact.dto';
//import { UpdateContactDto } from '../common/dtos/swashinfo/update-contact.dto';
//import { ResponseContactDto } from '../common/dtos/swashinfo/response-contact.dto';
import { PaginationDTO } from '../common/dtos/contacts/pagination.dto';
import { ContactDTO } from '../common/dtos/contacts/contact.dto';

@Injectable()
export class ContactsService {

  constructor(@InjectModel('Contact') private contactModel: Model<ContactDocument>) {}
    
  
    async create(createContactDto: CreateContactDto): Promise<Contact>{
      // check if contact exists
      //const createdContact = new this.contactModel(createContactDto);
      const createdContact = new this.contactModel({
        ...createContactDto,
        createdAt: new Date()  // Automatically sets the current date
      });
      //return createContactDto.email; return false;
      const contact = await this.getContactByEmail(createContactDto.email);     
      if (contact) {
        //return contact; 

        // Check if createdAt is within the last 24 hours
        const oneDayInMillis = 24 * 60 * 60 * 1000; // 1 day in milliseconds
        const currentTime = new Date().getTime();
        const contactCreatedAtTime = new Date(contact.createdAt).getTime();

        if (currentTime - contactCreatedAtTime < oneDayInMillis) {
          //throw new NotFoundException('You can not send more contact details in one day. Last contact details was submitted is not 1 day old for the given email.');
          throw new BadRequestException('You can not send more contact details in one day. Last contact details was submitted is not 1 day old for the given email.');
        }
        
        
      } 
        
      return createdContact.save(); // Return raw user, formatted in the controller
      //return plainToInstance(UserResponseDto, createdUser.save()); // Convert to UserResponseDto
    }
  
    

  async getContactByEmail(email: string) {
    return this.contactModel.findOne({email}).sort({ createdAt: -1 }).exec();
  } 
  

  async getContactById(id: string): Promise<Contact> {
    const contact = await this.contactModel.findById(id);
    if (!contact) {
      throw new NotFoundException(`Contact with ID ${id} not found`);
    }
    return contact;
  }

  // Get all contacts with pagination
  async getAllContacts(paginationDTO: PaginationDTO): Promise<{ data: ContactDTO[], total: number, page: number, limit: number }> {
    const { page, limit } = paginationDTO;

    const skip = (page - 1) * limit;
    
    const [contacts, total] = await Promise.all([
      this.contactModel.find().skip(skip).limit(limit).exec(),
      this.contactModel.countDocuments(),
    ]);

    const formattedContacts = contacts.map(contact => ({
      id: contact._id.toString(),  // Map _id to id
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      message: contact.message,
      createdAt: contact.createdAt,
    }));

    return {
      data: formattedContacts,
      total,
      page,
      limit,
    };
  }

  
  
  /* async getContactById(id: string): Promise<Contact> {
    const contact = await this.contactModel.findById(id).exec();
    if (!contact) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'Contact Not Found.',
        error: 'Bad Request',        
      });
    }
    return contact;
  } */

  // Method to delete a contact by ID

  async deleteContacts(id: string): Promise<{ deletedCount?: number }> {
    if(id === 'all') {
      // Delete all contacts
      return this.deleteAllContacts(); 
    } else{
      // If it's not 'delete-all', validate the ID and delete by _id
      if (!isValidObjectId(id)) {
        throw new BadRequestException('Invalid ID format');
      }else{ 
        return this.deleteContactById(id);
      }

    } 
    
  }

  async deleteContactById(id: string): Promise<any> {
    const deletedContact = await this.contactModel.findByIdAndDelete(id);
    if (!deletedContact) {
      throw new NotFoundException('Contact not found');
    }
    return {status: true, 'message':'Contact message has been deleted successfully!'};
    //return deletedContact;
  }

  // Method to delete all contacts
  async deleteAllContacts(): Promise<any> {
    const result = await this.contactModel.deleteMany({});    
    return {status: true, 'message': result.deletedCount+' Contact messages has been deleted successfully!'};    
  }

}