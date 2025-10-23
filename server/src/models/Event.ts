import mongoose, { Schema, Document, Model } from 'mongoose';

export interface EventDoc extends Document {
  type: string;
  userId?: mongoose.Types.ObjectId;
  sessionId?: mongoose.Types.ObjectId;
  productId?: mongoose.Types.ObjectId;
  payload?: Record<string, unknown>;
  ts: Date;
}

const EventSchema = new Schema<EventDoc>({
  type: { type: String, required: true, index: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  sessionId: { type: Schema.Types.ObjectId, ref: 'Session' },
  productId: { type: Schema.Types.ObjectId, ref: 'Product' },
  payload: { type: Schema.Types.Mixed },
  ts: { type: Date, default: Date.now, index: true },
});

export const Event: Model<EventDoc> = mongoose.models.Event || mongoose.model<EventDoc>('Event', EventSchema);
