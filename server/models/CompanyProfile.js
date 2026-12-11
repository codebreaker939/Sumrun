import mongoose from 'mongoose';

const workforceItemSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    count: { type: Number, required: true },
    code: { type: String, default: '' }
  },
  { _id: false }
);

const leaderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    designation: { type: String, required: true },
    boardLabel: { type: String, default: 'Board of Directors' },
    photoUrl: { type: String, default: '' },
    highlights: [{ type: String }]
  },
  { _id: false }
);

const companyProfileSchema = new mongoose.Schema(
  {
    singletonKey: { type: String, unique: true, default: 'main' },
    companyName: { type: String, required: true },
    tagline: { type: String, required: true },
    sectorsSummary: [{ type: String }],
    heroSubtitle: { type: String, required: true },
    aboutSummary: { type: String, required: true },
    aboutExtended: { type: String, required: true },
    aboutQuote: { type: String, required: true },
    keyCapabilities: [{ type: String }],
    vision: { type: String, required: true },
    missionIntro: { type: String, required: true },
    missionPoints: [{ type: String }],
    leadership: [leaderSchema],
    parentGroup: {
      name: { type: String, required: true },
      description: { type: String, required: true },
      yearsExperience: { type: Number, required: true },
      verticals: [{ type: String }]
    },
    keyStrengths: [
      {
        number: { type: String, required: true },
        title: { type: String, required: true },
        detail: { type: String, default: '' }
      }
    ],
    workforce: {
      total: { type: Number, required: true },
      quote: { type: String, required: true },
      breakdown: [workforceItemSchema]
    },
    contact: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, default: 'India' },
      phone: { type: String, required: true },
      email: { type: String, required: true },
      workingHours: { type: String, default: 'Mon – Sat, 9:00 AM – 6:30 PM IST' }
    }
  },
  { timestamps: true }
);

export default mongoose.model('CompanyProfile', companyProfileSchema);

