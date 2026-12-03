import { Category } from "../models/category.model";
import { categoryRepository } from "../repositories/category.repository";

const categoriesServices = {
  create: async (category: Category) => {
    await categoryRepository.create(category);
  },
  getById: async (id: string): Promise<Category | null> => {
    return await categoryRepository.getById(id);
  },
  findByName: async (name: string): Promise<Category | null> => {
    return await categoryRepository.findByName(name);
  },
  update: async (id: string, category: Partial<Category>) => {
    return await categoryRepository.update(id, category);
  },
  list: async (): Promise<Category[]> => {
    return await categoryRepository.list();
  },
  deleteById: async (id: string): Promise<Category | null> => {
    return await categoryRepository.deleteById(id);
  },
};

export { categoriesServices };
