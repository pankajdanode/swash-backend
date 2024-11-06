import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { Document, Types } from 'mongoose';

export type ContactDocument = Contact & Document;


@Schema({ timestamps: true })
export class Contact extends Document{


  _id: string; // Explicitly declare the _id field as ObjectId

  @Prop({ required: true })
  name: string;

  //unique: true,
  @Prop({ required: true, unique: false, lowercase: true, trim: true })
  email: string; 

  @Prop({ required: true, minlength: 10, maxlength: 15 })
  phone: string;

  @Prop({ required: true })
  message: string;

  @Prop({ required : false, type: Date, default: Date.now })
  createdAt?: Date;
}

export const ContactSchema = SchemaFactory.createForClass(Contact);