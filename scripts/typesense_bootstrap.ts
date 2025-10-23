import Typesense from 'typesense';
import dotenv from 'dotenv';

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

async function main() {
  const schema = {
    name: 'products',
    fields: [
      { name: 'id', type: 'string' },
      { name: 'title', type: 'string' },
      { name: 'brand', type: 'string', facet: true },
      { name: 'category', type: 'string', facet: true },
      { name: 'subcategory', type: 'string', facet: true },
      { name: 'price', type: 'float', facet: true },
      { name: 'salePrice', type: 'float', facet: true },
      { name: 'currency', type: 'string' },
      { name: 'images', type: 'string[]' },
      { name: 'colors', type: 'string[]', facet: true },
      { name: 'sizes', type: 'string[]', facet: true },
      { name: 'materials', type: 'string[]', facet: true },
      { name: 'styleTags', type: 'string[]', facet: true },
      { name: 'gender', type: 'string', facet: true },
      { name: 'availability', type: 'string', facet: true },
      { name: 'source_network', type: 'string', facet: true },
      { name: 'createdAt', type: 'int64' },
    ],
    default_sorting_field: 'createdAt',
  } as any;

  try {
    await client.collections('products').retrieve();
    console.log('Typesense collection exists');
  } catch {
    await client.collections().create(schema);
    console.log('Typesense collection created');
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
