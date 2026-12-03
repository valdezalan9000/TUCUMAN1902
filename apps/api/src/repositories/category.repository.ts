import { Category, CategoryModel } from "../models/category.model";

const categoryRepository = {
  create: async (category: Category) => {
    await CategoryModel.create(category);
  },
  getById: async (id: string): Promise<Category | null> => {
    return await CategoryModel.findById(id);
  },
  findByName: async (name: string): Promise<Category | null> => {
    return await CategoryModel.findOne({ name });
  },
  update: async (id: string, category: Partial<Category>) => {
    return await CategoryModel.findByIdAndUpdate(
      id,
      { $set: category },
      { new: true, runValidators: true },
    );
  },
  list: async (): Promise<Category[]> => {
    return await CategoryModel.find().sort({ name: 1 });
  },
  deleteById: async (id: string): Promise<Category | null> => {
    return await CategoryModel.findByIdAndDelete(id);
  },
};

export { categoryRepository };
