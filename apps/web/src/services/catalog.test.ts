import { describe, expect, it } from "vitest";
import type { CatalogFilters, Product } from "../types/catalog";
import {
  DEFAULT_FILTERS,
  filterProducts,
  getDiscountPercent,
  parseFilters,
} from "./catalog";

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: "1",
    slug: "producto-1",
    name: "Gift card",
    category: "gift-cards",
    categoryLabel: "Gift cards",
    platform: "Steam",
    platformShort: "ST",
    price: 1000,
    previousPrice: 1500,
    currency: "ARS",
    rating: 4.5,
    reviewCount: 10,
    available: true,
    stock: 5,
    quantityEnabled: false,
    region: "Global",
    description: "Producto digital",
    highlights: [],
    gallery: [],
    accent: "#00a8e8",
    featured: false,
    bestSeller: false,
    newRelease: false,
    onSale: true,
    ...overrides,
  };
}

function withFilters(overrides: Partial<CatalogFilters> = {}): CatalogFilters {
  return { ...DEFAULT_FILTERS, ...overrides };
}

describe("catalog service", () => {
  const products = [
    makeProduct({ id: "1", price: 1000, previousPrice: 1500 }),
    makeProduct({ id: "2", name: "Membresía", price: 500, previousPrice: undefined }),
  ];

  it("filtra por texto y rango de precio", () => {
    const result = filterProducts(
      products,
      withFilters({ query: "gift", minPrice: "900", maxPrice: "1100" }),
    );

    expect(result.map((product) => product.id)).toEqual(["1"]);
  });

  it("ordena por menor precio", () => {
    const result = filterProducts(products, withFilters({ sort: "price-asc" }));

    expect(result.map((product) => product.id)).toEqual(["2", "1"]);
  });

  it("solo muestra ofertas", () => {
    const result = filterProducts(products, withFilters({ onlyOffers: true }));

    expect(result.map((product) => product.id)).toEqual(["1"]);
  });

  it("interpreta filtros de la URL", () => {
    const filters = parseFilters(
      new URLSearchParams("q=gift&offers=1&available=1&sort=price-desc"),
    );

    expect(filters).toMatchObject({
      query: "gift",
      onlyOffers: true,
      onlyAvailable: true,
      sort: "price-desc",
    });
  });

  it("calcula el porcentaje de descuento", () => {
    expect(getDiscountPercent(products[0])).toBe(33);
    expect(getDiscountPercent(products[1])).toBe(0);
  });
});
