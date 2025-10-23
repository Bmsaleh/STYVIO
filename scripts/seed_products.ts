import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Product } from '../server/src/models/Product.js';
import { adapters } from '../server/src/affiliates/adapters.js';

dotenv.config();

async function main() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/stylvio';
  await mongoose.connect(uri);

  const count = 100;
  const batch = (await Promise.all(adapters.map((a) => a.ingestMock(Math.floor(count / adapters.length)))))
    .flat();

  // map to Product model shape
  const docs = batch.map((p, idx) => ({
    source: { network: p.network, merchantId: p.merchantId, affiliateId: p.affiliateId, deeplink: p.deeplink },
    title: p.title,
    brand: p.brand,
    category: p.category,
    subcategory: p.subcategory,
    price: p.price,
    salePrice: p.salePrice,
    currency: p.currency,
    images: p.images,
    colors: p.colors,
    sizes: p.sizes,
    materials: p.materials,
    styleTags: p.styleTags,
    gender: p.gender,
    availability: p.availability,
    rating: Math.random() > 0.6 ? Math.round(Math.random() * 5) : undefined,
    meta: { country: 'US', language: 'en' },
    createdAt: new Date(Date.now() - idx * 1000),
    updatedAt: new Date(),
  }));

  await Product.deleteMany({});
  const created = await Product.insertMany(docs, { ordered: false });
  console.log(`Seeded ${created.length} products`);
  await mongoose.disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await mongoose.disconnect();
  process.exit(1);
});
