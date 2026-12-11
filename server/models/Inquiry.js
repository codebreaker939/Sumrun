import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    organization: { type: String, default: '', trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    serviceInterest: { type: String, required: true, trim: true },
    projectLocation: { type: String, default: '', trim: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['New', 'Reviewed', 'Contacted'],
      default: 'New'
    }
  },
  { timestamps: true }
);

export default mongoose.model('Inquiry', inquirySchema);

