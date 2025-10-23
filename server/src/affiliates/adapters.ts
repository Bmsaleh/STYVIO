import { AffiliateAdapter, AffiliateProduct } from './types.js';

function randomFrom<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

const brands = ['Lemaire', 'The Row', 'COS', 'Totême', 'Acne Studios', 'Saint Laurent'];
const categories = ['Clothing', 'Shoes', 'Bags', 'Accessories'];
const subcategories = ['Coats', 'Knitwear', 'Trousers', 'Sneakers', 'Shoulder Bags'];
const colors = ['Black', 'White', 'Navy', 'Taupe', 'Grey', 'Camel'];
const sizes = ['XS','S','M','L','XL','36','38','40'];
const materials = ['Wool','Cashmere','Silk','Cotton','Leather'];
const styleTags = ['Minimal', 'Classic', 'Contemporary', 'Tailored', 'Monochrome'];

function makeAdapter(name: AffiliateProduct['network']): AffiliateAdapter {
  return {
    name,
    async ingestMock(count: number): Promise<AffiliateProduct[]> {
      const items: AffiliateProduct[] = [];
      for (let i = 0; i < count; i++) {
        const brand = randomFrom(brands);
        const category = randomFrom(categories);
        const sub = randomFrom(subcategories);
        const price = Math.floor(Math.random() * 900) + 100;
        items.push({
          network: name,
          merchantId: `${name}-m-${Math.ceil(Math.random()*50)}`,
          affiliateId: `${name}-a-${Math.ceil(Math.random()*1000)}`,
          deeplink: `https://merchant.example.com/${name}/${brand.toLowerCase()}-${sub.toLowerCase()}-${i}`,
          title: `${brand} ${sub}`,
          brand,
          category,
          subcategory: sub,
          price,
          salePrice: Math.random() > 0.7 ? price - Math.floor(Math.random() * 100) : undefined,
          currency: 'USD',
          images: [
            `https://picsum.photos/seed/${name}-${i}/800/1000`,
          ],
          colors: [randomFrom(colors)],
          sizes: [randomFrom(sizes)],
          materials: [randomFrom(materials)],
          styleTags: [randomFrom(styleTags)],
          gender: Math.random() > 0.5 ? 'women' : 'men',
          availability: Math.random() > 0.1 ? 'in_stock' : 'out_of_stock',
        });
      }
      return items;
    },
  };
}

export const awin = makeAdapter('awin');
export const cj = makeAdapter('cj');
export const impact = makeAdapter('impact');
export const rakuten = makeAdapter('rakuten');
export const amazon = makeAdapter('amazon');

export const adapters: AffiliateAdapter[] = [awin, cj, impact, rakuten, amazon];
