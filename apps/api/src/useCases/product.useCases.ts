import { isValidObjectId } from "mongoose";
import { AppError } from "../errors/AppError";
import { Product } from "../models/product.model";
import { categoriesServices } from "../services/category.service";
import { productsServices } from "../services/product.service";

type PaginatedProducts = {
  results: Product[];
  total: number;
  totalPages: number;
  currentPage: number;
  limit: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
};

function productNotFound(): AppError {
  return new AppError("PRODUCT-NOT-FOUND", "Producto no encontrado", 404);
}

const productUseCases = {
  list: async (
    page: number,
    limit: number,
    name?: string,
  ): Promise<PaginatedProducts> => {
    const { results, total } = await productsServices.list(page, limit, name);
    const totalPages = Math.max(Math.ceil(total / limit), 1);

    return {
      results,
      total,
      totalPages,
      currentPage: page,
      limit,
      hasPrevPage: page > 1,
      hasNextPage: page < totalPages,
    };
  },
  getById: async (id: string): Promise<Product> => {
    if (!isValidObjectId(id)) throw productNotFound();
    const productFound = await productsServices.getById(id);
    if (!productFound) throw productNotFound();
    return productFound;
  },
  create: async (product: Product) => {
    const categoryFound = await categoriesServices.getById(String(product.category_id));
    if (!categoryFound) {
      throw new AppError("CATEGORY-NOT-FOUND", "La categoría no existe", 400);
    }
    await productsServices.create(product);
  },
  update: async (id: string, product: Partial<Product>) => {
    if (!isValidObjectId(id)) throw productNotFound();
    const existing = await productsServices.getById(id);
    if (!existing) throw productNotFound();

    if (product.category_id) {
      const categoryFound = await categoriesServices.getById(String(product.category_id));
      if (!categoryFound) {
        throw new AppError("CATEGORY-NOT-FOUND", "La categoría no existe", 400);
      }
    }

    const updated = await productsServices.update(id, product);
    if (!updated) throw productNotFound();
    return updated;
  },
  deleteById: async (id: string) => {
    if (!isValidObjectId(id)) throw productNotFound();
    const productFound = await productsServices.getById(id);
    if (!productFound) throw productNotFound();
    if (productFound.stock > 0) {
      throw new AppError(
        "PRODUCT-STOCKED",
        "Desactivá el producto en lugar de borrarlo mientras tenga stock",
        409,
      );
    }
    await productsServices.deleteById(id);
  },
};

export { productUseCases };
