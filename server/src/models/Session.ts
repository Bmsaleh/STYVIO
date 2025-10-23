import mongoose, { Schema, Document, Model } from 'mongoose';

export interface SessionDoc extends Document {
  userId?: mongoose.Types.ObjectId;
  deviceId: string;
  ua?: string;
  startedAt: Date;
  lastSeenAt: Date;
}

const SessionSchema = new Schema<SessionDoc>({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  deviceId: { type: String, required: true, index: true },
  ua: { type: String },
  startedAt: { type: Date, default: Date.now },
  lastSeenAt: { type: Date, default: Date.now },
});

export const Session: Model<SessionDoc> = mongoose.models.Session || mongoose.model<SessionDoc>('Session', SessionSchema);
