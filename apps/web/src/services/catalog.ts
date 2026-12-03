import { mockCategories } from "../data/mockCategories";
import { mockProducts } from "../data/mockProducts";
import type { CatalogFilters, Category, Product, SortOption } from "../types/catalog";

const DEFAULT_FILTERS: CatalogFilters = {
  query: "",
  category: "",
  platform: "",
  minPrice: "",
  maxPrice: "",
  onlyOffers: false,
  onlyAvailable: false,
  sort: "relevance",
};

const SORT_OPTIONS: SortOption[] = [
  "relevance",
  "price-asc",
  "price-desc",
  "popularity",
  "newest",
];

function isSortOption(value: string): value is SortOption {
  return SORT_OPTIONS.includes(value as SortOption);
}

function mocksEnabled(): boolean {
  return import.meta.env.DEV;
}

function listProducts(): Product[] {
  return mocksEnabled() ? mockProducts : [];
}

function getProductById(id: string): Product | undefined {
  return listProducts().find((item) => item.id === id);
}

function getProductBySlug(slug: string): Product | undefined {
  return listProducts().find((item) => item.slug === slug);
}

function listCategories(): Category[] {
  if (!mocksEnabled()) return [];
  return mockCategories.map((category) => ({
    ...category,
    count: mockProducts.filter((item) => item.category === category.slug).length,
  }));
}

function listPlatforms(): string[] {
  return Array.from(new Set(listProducts().map((item) => item.platform))).sort((a, b) =>
    a.localeCompare(b, "es"),
  );
}

function parseFilters(params: URLSearchParams): Partial<CatalogFilters> {
  const result: Partial<CatalogFilters> = {};
  const query = params.get("q");
  const category = params.get("category");
  const platform = params.get("platform");
  const minPrice = params.get("min");
  const maxPrice = params.get("max");
  const sort = params.get("sort");

  if (query !== null) result.query = query;
  if (category !== null) result.category = category;
  if (platform !== null) result.platform = platform;
  if (minPrice !== null) result.minPrice = minPrice;
  if (maxPrice !== null) result.maxPrice = maxPrice;
  if (params.has("offers")) result.onlyOffers = params.get("offers") === "1";
  if (params.has("available")) result.onlyAvailable = params.get("available") === "1";
  if (sort && isSortOption(sort)) result.sort = sort;

  return result;
}

function filterProducts(products: Product[], filters: CatalogFilters): Product[] {
  const query = filters.query.trim().toLocaleLowerCase("es");
  const min = Number.parseFloat(filters.minPrice);
  const max = Number.parseFloat(filters.maxPrice);

  const result = products.filter((item) => {
    const searchable = `${item.name} ${item.platform} ${item.categoryLabel}`.toLocaleLowerCase("es");
    if (query && !searchable.includes(query)) return false;
    if (filters.category && item.category !== filters.category) return false;
    if (filters.platform && item.platform !== filters.platform) return false;
    if (Number.isFinite(min) && item.price < min) return false;
    if (Number.isFinite(max) && item.price > max) return false;
    if (filters.onlyOffers && !(item.previousPrice && item.previousPrice > item.price)) return false;
    if (filters.onlyAvailable && !item.available) return false;
    return true;
  });

  switch (filters.sort) {
    case "price-asc":
      return result.sort((a, b) => a.price - b.price);
    case "price-desc":
      return result.sort((a, b) => b.price - a.price);
    case "popularity":
      return result.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "newest":
      return result.sort(
        (a, b) => Number(b.newRelease) - Number(a.newRelease) || b.id.localeCompare(a.id),
      );
    default:
      return result;
  }
}

function formatPrice(value: number, currency: Product["currency"]): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function getDiscountPercent(product: Product): number {
  if (!product.previousPrice || product.previousPrice <= product.price) return 0;
  return Math.round((1 - product.price / product.previousPrice) * 100);
}

export {
  DEFAULT_FILTERS,
  SORT_OPTIONS,
  filterProducts,
  formatPrice,
  getDiscountPercent,
  getProductById,
  getProductBySlug,
  isSortOption,
  listCategories,
  listPlatforms,
  listProducts,
  parseFilters,
};
