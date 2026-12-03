import { isValidObjectId } from "mongoose";
import { AppError } from "../errors/AppError";
import { Category } from "../models/category.model";
import { categoriesServices } from "../services/category.service";
import { productsServices } from "../services/product.service";

function categoryNotFound(): AppError {
  return new AppError("CATEGORY-NOT-FOUND", "Categoría no encontrada", 404);
}

const categoryUseCases = {
  list: async (): Promise<Category[]> => {
    return await categoriesServices.list();
  },
  getById: async (id: string): Promise<Category> => {
    if (!isValidObjectId(id)) throw categoryNotFound();
    const categoryFound = await categoriesServices.getById(id);
    if (!categoryFound) throw categoryNotFound();
    return categoryFound;
  },
  create: async (category: Category) => {
    const categoryExists = await categoriesServices.findByName(category.name);
    if (categoryExists) {
      throw new AppError("CATEGORY-ALREADY-EXISTS", "La categoría ya existe", 400);
    }
    await categoriesServices.create(category);
  },
  update: async (id: string, category: Partial<Category>) => {
    if (!isValidObjectId(id)) throw categoryNotFound();
    const existing = await categoriesServices.getById(id);
    if (!existing) throw categoryNotFound();

    if (category.name && category.name !== existing.name) {
      const duplicate = await categoriesServices.findByName(category.name);
      if (duplicate) {
        throw new AppError("CATEGORY-ALREADY-EXISTS", "La categoría ya existe", 400);
      }
    }

    const updated = await categoriesServices.update(id, category);
    if (!updated) throw categoryNotFound();
    return updated;
  },
  deleteById: async (id: string) => {
    if (!isValidObjectId(id)) throw categoryNotFound();
    const categoryFound = await categoriesServices.getById(id);
    if (!categoryFound) throw categoryNotFound();

    const productsCount = await productsServices.countByCategory(id);
    if (productsCount > 0) {
      throw new AppError(
        "CATEGORY-IN-USE",
        "No se puede borrar una categoría con productos asociados",
        409,
      );
    }

    await categoriesServices.deleteById(id);
  },
};

export { categoryUseCases };
