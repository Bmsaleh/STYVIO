import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ProductDoc extends Document {
  source: {
    network: string;
    merchantId?: string;
    affiliateId?: string;
    deeplink?: string;
  };
  title: string;
  brand: string;
  category: string;
  subcategory?: string;
  price: number;
  salePrice?: number;
  currency: string;
  images: string[];
  colors: string[];
  sizes: string[];
  materials: string[];
  styleTags: string[];
  gender?: string;
  availability: string;
  rating?: number;
  meta?: { country?: string; language?: string };
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<ProductDoc>(
  {
    source: {
      network: { type: String, required: true },
      merchantId: { type: String },
      affiliateId: { type: String },
      deeplink: { type: String },
    },
    title: { type: String, required: true },
    brand: { type: String, index: true },
    category: { type: String, index: true },
    subcategory: { type: String },
    price: { type: Number, required: true },
    salePrice: { type: Number },
    currency: { type: String, default: 'USD' },
    images: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    sizes: { type: [String], default: [] },
    materials: { type: [String], default: [] },
    styleTags: { type: [String], default: [] },
    gender: { type: String },
    availability: { type: String, default: 'in_stock' },
    rating: { type: Number },
    meta: {
      country: { type: String },
      language: { type: String },
    },
  },
  { timestamps: true }
);

ProductSchema.index({ title: 'text', brand: 'text', category: 'text', subcategory: 'text', styleTags: 'text' });

export const Product: Model<ProductDoc> = mongoose.models.Product || mongoose.model<ProductDoc>('Product', ProductSchema);
