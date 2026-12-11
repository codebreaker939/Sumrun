import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    siteName: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    workType: { type: String, required: true, trim: true },
    caption: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true },
    featuredLarge: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 1 }
  },
  { timestamps: true }
);

export default mongoose.model('GalleryItem', galleryItemSchema);

