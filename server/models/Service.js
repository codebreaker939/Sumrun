import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    code: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true },
    overview: { type: String, required: true },
    deliverables: [{ type: String, required: true }],
    imageUrl: { type: String, required: true },
    displayOrder: { type: Number, default: 1 }
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);

