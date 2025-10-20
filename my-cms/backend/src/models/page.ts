import { Schema, model } from 'mongoose';

const pageSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

pageSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

const Page = model('Page', pageSchema);

export default Page;