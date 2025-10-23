import Typesense from 'typesense';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Product, ProductDoc } from '../server/src/models/Product.js';

dotenv.config();

const host = process.env.TYPESENSE_HOST || 'localhost';
const port = parseInt(process.env.TYPESENSE_PORT || '8108', 10);
const protocol = process.env.TYPESENSE_PROTOCOL || 'http';
const apiKey = process.env.TYPESENSE_API_KEY || 'xyz';

const client = new Typesense.Client({
  nodes: [{ host, port, protocol }],
  apiKey,
  connectionTimeoutSeconds: 2,
});

function toDoc(p: ProductDoc) {
  return {
    id: String(p._id),
    title: p.title,
    brand: p.brand,
    category: p.category,
    subcategory: p.subcategory || '',
    price: p.price,
    salePrice: p.salePrice || 0,
    currency: p.currency,
    images: p.images,
    colors: p.colors,
    sizes: p.sizes,
    materials: p.materials,
    styleTags: p.styleTags,
    gender: p.gender || '',
    availability: p.availability,
    source_network: p.source.network,
    createdAt: Math.floor(new Date(p.createdAt).getTime() / 1000),
  };
}

async function main() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/stylvio';
  await mongoose.connect(uri);
  const products = await Product.find().limit(1000);
  const docs = products.map(toDoc);
  if (docs.length === 0) {
    console.log('No products to index');
    return;
  }
  await client.collections('products').documents().import(docs, { action: 'upsert' });
  console.log(`Indexed ${docs.length} products to Typesense`);
  await mongoose.disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await mongoose.disconnect();
  process.exit(1);
});
