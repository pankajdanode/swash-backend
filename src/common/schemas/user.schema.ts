import { Schema, Document } from 'mongoose';

export interface User extends Document {
  name: string;
  username: string;
  email: string;
  password: string;
  isAdmin: boolean;
  createdAt: Date;
  address?: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  orders: string[]; // Array of order IDs
}

export const UserSchema = new Schema({
  name: { type: String, required: false},
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  isAdmin: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  address: {
    street: { type: String },
    city: { type: String },
    postalCode: { type: String },
    country: { type: String },
  },
  orders: [{ type: Schema.Types.ObjectId, ref: 'Order' }], // Reference to order collection
});
