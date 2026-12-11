import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    projectCode: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    country: { type: String, default: 'India' },
    status: {
      type: String,
      enum: ['Ongoing', 'Completed', 'Upcoming'],
      default: 'Ongoing'
    },
    sector: { type: String, required: true, trim: true },
    workPackagesCount: { type: Number, required: true },
    workPackages: [{ type: String, required: true }],
    summary: { type: String, required: true },
    executionNotes: { type: String, default: '' },
    coverImage: { type: String, required: true },
    galleryImages: [
      {
        url: { type: String, required: true },
        caption: { type: String, required: true }
      }
    ],
    featured: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 1 }
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);

