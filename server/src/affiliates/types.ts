export interface AffiliateProduct {
  network: 'awin' | 'cj' | 'impact' | 'rakuten' | 'amazon';
  merchantId?: string;
  affiliateId?: string;
  deeplink?: string;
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
}

export interface AffiliateAdapter {
  name: string;
  ingestMock(count: number): Promise<AffiliateProduct[]>;
}
