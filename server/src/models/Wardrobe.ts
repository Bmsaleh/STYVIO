import mongoose, { Schema, Document, Model } from 'mongoose';

export interface WardrobeItem {
  productId: mongoose.Types.ObjectId;
  note?: string;
}

export interface WardrobeDoc extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  items: WardrobeItem[];
  coverImage?: string;
  visibility?: 'private' | 'unlisted' | 'public';
}

const WardrobeSchema = new Schema<WardrobeDoc>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true },
  items: [
    {
      productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
      note: { type: String },
    },
  ],
  coverImage: { type: String },
  visibility: { type: String, enum: ['private', 'unlisted', 'public'], default: 'private' },
});

export const Wardrobe: Model<WardrobeDoc> = mongoose.models.Wardrobe || mongoose.model<WardrobeDoc>('Wardrobe', WardrobeSchema);
