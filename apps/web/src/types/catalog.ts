export type Currency = "ARS" | "USD";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  platform: string;
  platformShort: string;
  price: number;
  previousPrice?: number;
  currency: Currency;
  rating: number;
  reviewCount: number;
  available: boolean;
  stock: number;
  quantityEnabled: boolean;
  region: string;
  description: string;
  highlights: string[];
  gallery: string[];
  accent: string;
  featured: boolean;
  bestSeller: boolean;
  newRelease: boolean;
  onSale: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  accent: string;
  count: number;
}

export type SortOption =
  | "relevance"
  | "price-asc"
  | "price-desc"
  | "popularity"
  | "newest";

export interface CatalogFilters {
  query: string;
  category: string;
  platform: string;
  minPrice: string;
  maxPrice: string;
  onlyOffers: boolean;
  onlyAvailable: boolean;
  sort: SortOption;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
