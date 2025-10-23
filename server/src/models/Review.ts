import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ReviewDoc extends Document {
  userId: mongoose.Types.ObjectId;
  productId: mongoose.Types.ObjectId;
  rating: number;
  text?: string;
  photos: string[];
  ts: Date;
  status: 'pending' | 'approved' | 'rejected';
}

const ReviewSchema = new Schema<ReviewDoc>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  text: { type: String },
  photos: { type: [String], default: [] },
  ts: { type: Date, default: Date.now },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
});

export const Review: Model<ReviewDoc> = mongoose.models.Review || mongoose.model<ReviewDoc>('Review', ReviewSchema);
