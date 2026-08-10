import mongoose, { Schema } from 'mongoose';

const registrationSchema = new Schema({
  participant: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
  registrationDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
  ticketCode: { type: String, required: true }
});

export const RegistrationModel = mongoose.models.Registration || mongoose.model('Registration', registrationSchema);
