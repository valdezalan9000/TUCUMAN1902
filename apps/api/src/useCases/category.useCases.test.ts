import { beforeEach, describe, expect, it, vi } from "vitest";
import { categoriesServices } from "../services/category.service";
import { productsServices } from "../services/product.service";
import { categoryUseCases } from "./category.useCases";

vi.mock("../services/category.service", () => ({
  categoriesServices: {
    list: vi.fn(),
    getById: vi.fn(),
    findByName: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    deleteById: vi.fn(),
  },
}));

vi.mock("../services/product.service", () => ({
  productsServices: {
    countByCategory: vi.fn(),
  },
}));

const mockedCategories = vi.mocked(categoriesServices);
const mockedProducts = vi.mocked(productsServices);

const category = {
  name: "Gift cards",
  description: "Tarjetas de regalo",
  active: true,
};

describe("categoryUseCases", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza categorías duplicadas al crear", async () => {
    mockedCategories.findByName.mockResolvedValue(category);

    await expect(categoryUseCases.create(category)).rejects.toMatchObject({
      code: "CATEGORY-ALREADY-EXISTS",
      status: 400,
    });
    expect(mockedCategories.create).not.toHaveBeenCalled();
  });

  it("rechaza renombrar a una categoría existente", async () => {
    mockedCategories.getById.mockResolvedValue({
      name: "Juegos",
      description: "Videojuegos",
      active: true,
    });
    mockedCategories.findByName.mockResolvedValue(category);

    await expect(
      categoryUseCases.update("507f1f77bcf86cd799439011", { name: "Gift cards" }),
    ).rejects.toMatchObject({ code: "CATEGORY-ALREADY-EXISTS" });
  });

  it("no borra una categoría con productos", async () => {
    mockedCategories.getById.mockResolvedValue(category);
    mockedProducts.countByCategory.mockResolvedValue(2);

    await expect(
      categoryUseCases.deleteById("507f1f77bcf86cd799439011"),
    ).rejects.toMatchObject({ code: "CATEGORY-IN-USE", status: 409 });
    expect(mockedCategories.deleteById).not.toHaveBeenCalled();
  });

  it("borra una categoría vacía", async () => {
    mockedCategories.getById.mockResolvedValue(category);
    mockedProducts.countByCategory.mockResolvedValue(0);

    await categoryUseCases.deleteById("507f1f77bcf86cd799439011");

    expect(mockedCategories.deleteById).toHaveBeenCalledWith("507f1f77bcf86cd799439011");
  });
});
