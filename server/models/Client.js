import mongoose from 'mongoose';

const clientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Parent Group', 'Railway Sector', 'Civil & Structural', 'Industrial & Power', 'Public Infrastructure'],
      required: true
    },
    region: { type: String, required: true, trim: true },
    relationshipType: { type: String, required: true, trim: true },
    scopeDelivered: [{ type: String }],
    description: { type: String, required: true },
    displayOrder: { type: Number, default: 1 }
  },
  { timestamps: true }
);

export default mongoose.model('Client', clientSchema);

