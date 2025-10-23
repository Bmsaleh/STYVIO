import mongoose, { Schema, Document, Model } from 'mongoose';

export interface Consent {
  analytics: boolean;
  marketing: boolean;
  cdp: boolean;
}

export interface Preferences {
  styles: string[];
  sizes: string[];
  colors: string[];
  budgetRange?: { min: number; max: number };
  dislikedBrands?: string[];
}

export interface GeoInfo {
  country?: string;
  city?: string;
}

export interface UserDoc extends Document {
  email?: string;
  phone?: string;
  consent: Consent;
  preferences: Preferences;
  geo: GeoInfo;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<UserDoc>(
  {
    email: { type: String, index: true },
    phone: { type: String },
    consent: {
      analytics: { type: Boolean, default: false },
      marketing: { type: Boolean, default: false },
      cdp: { type: Boolean, default: false },
    },
    preferences: {
      styles: { type: [String], default: [] },
      sizes: { type: [String], default: [] },
      colors: { type: [String], default: [] },
      budgetRange: {
        min: { type: Number, default: 0 },
        max: { type: Number, default: 0 },
      },
      dislikedBrands: { type: [String], default: [] },
    },
    geo: {
      country: { type: String },
      city: { type: String },
    },
  },
  { timestamps: true }
);

export const User: Model<UserDoc> = mongoose.models.User || mongoose.model<UserDoc>('User', UserSchema);
