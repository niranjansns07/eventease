import mongoose, { Schema } from 'mongoose';

const categorySchema = new Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  icon: { type: String }
});

export const CategoryModel = mongoose.models.Category || mongoose.model('Category', categorySchema);
