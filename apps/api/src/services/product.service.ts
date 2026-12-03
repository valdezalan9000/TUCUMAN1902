import { Product } from "../models/product.model";
import { productRepository } from "../repositories/product.repository";

const productsServices = {
  create: async (product: Product) => {
    await productRepository.create(product);
  },
  getById: async (id: string): Promise<Product | null> => {
    return await productRepository.getById(id);
  },
  update: async (id: string, product: Partial<Product>) => {
    return await productRepository.update(id, product);
  },
  deleteById: async (id: string): Promise<Product | null> => {
    return await productRepository.deleteById(id);
  },
  list: async (page: number, limit: number, name?: string) => {
    return await productRepository.list(page, limit, name);
  },
  countByCategory: async (categoryId: string): Promise<number> => {
    return await productRepository.countByCategory(categoryId);
  },
  decreaseStock: async (items: Array<{ product_id: unknown; quantity: number }>) => {
    await productRepository.decreaseStock(items);
  },
};

export { productsServices };
