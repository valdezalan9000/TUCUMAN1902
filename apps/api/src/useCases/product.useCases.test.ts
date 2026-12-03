import { Types } from "mongoose";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CURRENCY, Product } from "../models/product.model";
import { categoriesServices } from "../services/category.service";
import { productsServices } from "../services/product.service";
import { productUseCases } from "./product.useCases";

vi.mock("../services/product.service", () => ({
  productsServices: {
    list: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    deleteById: vi.fn(),
    countByCategory: vi.fn(),
    decreaseStock: vi.fn(),
  },
}));

vi.mock("../services/category.service", () => ({
  categoriesServices: {
    getById: vi.fn(),
  },
}));

const mockedProducts = vi.mocked(productsServices);
const mockedCategories = vi.mocked(categoriesServices);

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    name: "Producto de prueba",
    price: 1000,
    currency: CURRENCY.ARS,
    stock: 0,
    active: true,
    category_id: new Types.ObjectId(),
    createdBy_id: new Types.ObjectId(),
    ...overrides,
  };
}

describe("productUseCases", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calcula la paginación de la lista", async () => {
    mockedProducts.list.mockResolvedValue({ results: [], total: 7 });

    const result = await productUseCases.list(2, 5);

    expect(result.totalPages).toBe(2);
    expect(result.hasPrevPage).toBe(true);
    expect(result.hasNextPage).toBe(false);
  });

  it("rechaza un id inválido", async () => {
    await expect(productUseCases.getById("no-es-un-id")).rejects.toMatchObject({
      code: "PRODUCT-NOT-FOUND",
      status: 404,
    });
  });

  it("no crea un producto con una categoría inexistente", async () => {
    mockedCategories.getById.mockResolvedValue(null);

    await expect(productUseCases.create(makeProduct())).rejects.toMatchObject({
      code: "CATEGORY-NOT-FOUND",
      status: 400,
    });
    expect(mockedProducts.create).not.toHaveBeenCalled();
  });

  it("crea un producto cuando la categoría existe", async () => {
    mockedCategories.getById.mockResolvedValue({
      name: "Categoría",
      description: "Descripción",
      active: true,
    });
    const product = makeProduct();

    await productUseCases.create(product);

    expect(mockedProducts.create).toHaveBeenCalledWith(product);
  });

  it("no borra un producto con stock", async () => {
    mockedProducts.getById.mockResolvedValue(makeProduct({ stock: 3 }));

    await expect(productUseCases.deleteById("507f1f77bcf86cd799439011")).rejects.toMatchObject({
      code: "PRODUCT-STOCKED",
      status: 409,
    });
    expect(mockedProducts.deleteById).not.toHaveBeenCalled();
  });

  it("borra un producto sin stock", async () => {
    mockedProducts.getById.mockResolvedValue(makeProduct({ stock: 0 }));

    await productUseCases.deleteById("507f1f77bcf86cd799439011");

    expect(mockedProducts.deleteById).toHaveBeenCalledWith("507f1f77bcf86cd799439011");
  });
});
