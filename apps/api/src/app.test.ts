import { Types } from "mongoose";
import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createApp } from "./app";
import { categoryUseCases } from "./useCases/category.useCases";
import { productUseCases } from "./useCases/product.useCases";
import { userUseCases } from "./useCases/user.useCases";

vi.mock("./useCases/product.useCases", () => ({
  productUseCases: {
    list: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    deleteById: vi.fn(),
  },
}));

vi.mock("./useCases/category.useCases", () => ({
  categoryUseCases: {
    list: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    deleteById: vi.fn(),
  },
}));

vi.mock("./useCases/user.useCases", () => ({
  userUseCases: {
    create: vi.fn(),
    checkCredentials: vi.fn(),
    getProfile: vi.fn(),
    list: vi.fn(),
    updateRole: vi.fn(),
    updateActive: vi.fn(),
    deactivate: vi.fn(),
  },
}));

vi.mock("./middleware/jwt", () => ({
  verifyToken: (req: any, res: any, next: any) => {
    if (!req.headers.authorization) {
      return res.status(401).json({ message: "Token requerido" });
    }
    req.user = {
      id: "507f1f77bcf86cd799439011",
      email: "admin@almarx.test",
      role: req.headers["x-role"] === "CLIENT" ? "CLIENT" : "ADMIN",
    };
    next();
  },
  authorizeRoles: (...roles: string[]) => (req: any, res: any, next: any) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Sin permisos" });
    }
    next();
  },
}));

const app = createApp({ skipDbCheck: true });
const mockedProducts = vi.mocked(productUseCases);
const mockedCategories = vi.mocked(categoryUseCases);
const mockedUsers = vi.mocked(userUseCases);

const validProduct = {
  name: "Gift card de prueba",
  price: 5000,
  currency: "ARS",
  stock: 10,
  active: true,
  category_id: new Types.ObjectId().toString(),
};

describe("API v1", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedProducts.list.mockResolvedValue({
      results: [],
      total: 0,
      totalPages: 1,
      currentPage: 1,
      limit: 10,
      hasPrevPage: false,
      hasNextPage: false,
    });
    mockedCategories.list.mockResolvedValue([]);
    mockedUsers.create.mockResolvedValue({
      token: "token-de-prueba",
      user: { id: "1", name: "Ana", lastname: "Perez", email: "ana@example.com", role: "CLIENT" },
    } as never);
    mockedUsers.checkCredentials.mockResolvedValue({
      token: "token-de-prueba",
      user: { id: "1", name: "Ana", lastname: "Perez", email: "ana@example.com", role: "CLIENT" },
    } as never);
  });

  it("responde health sin base de datos", async () => {
    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("mantiene el alias /health", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
  });

  it("lista productos con paginación", async () => {
    const response = await request(app).get("/api/v1/product?limit=2");

    expect(response.status).toBe(200);
    expect(mockedProducts.list).toHaveBeenCalledWith(1, 2, undefined);
  });

  it("mantiene el alias /product", async () => {
    const response = await request(app).get("/product");

    expect(response.status).toBe(200);
    expect(mockedProducts.list).toHaveBeenCalledWith(1, 10, undefined);
  });

  it("exige token para crear productos", async () => {
    const response = await request(app).post("/api/v1/product").send(validProduct);

    expect(response.status).toBe(401);
    expect(mockedProducts.create).not.toHaveBeenCalled();
  });

  it("niega la creación a un cliente", async () => {
    const response = await request(app)
      .post("/api/v1/product")
      .set("Authorization", "Bearer token")
      .set("x-role", "CLIENT")
      .send(validProduct);

    expect(response.status).toBe(403);
  });

  it("crea un producto como administrador", async () => {
    const response = await request(app)
      .post("/api/v1/product")
      .set("Authorization", "Bearer token")
      .send(validProduct);

    expect(response.status).toBe(201);
    expect(mockedProducts.create).toHaveBeenCalledWith(
      expect.objectContaining({ name: validProduct.name }),
    );
  });

  it("valida el precio en la actualización", async () => {
    const response = await request(app)
      .patch(`/api/v1/product/${new Types.ObjectId().toString()}`)
      .set("Authorization", "Bearer token")
      .send({ price: -1 });

    expect(response.status).toBe(400);
    expect(mockedProducts.update).not.toHaveBeenCalled();
  });

  it("borra un producto como administrador", async () => {
    const id = new Types.ObjectId().toString();
    const response = await request(app)
      .delete(`/api/v1/product/${id}`)
      .set("Authorization", "Bearer token");

    expect(response.status).toBe(200);
    expect(mockedProducts.deleteById).toHaveBeenCalledWith(id);
  });

  it("lista categorías", async () => {
    const response = await request(app).get("/api/v1/category");

    expect(response.status).toBe(200);
    expect(mockedCategories.list).toHaveBeenCalled();
  });

  it("responde 404 para rutas desconocidas", async () => {
    const response = await request(app).get("/api/v1/no-existe");

    expect(response.status).toBe(404);
  });

  it("registra un usuario y devuelve token", async () => {
    const response = await request(app).post("/api/v1/user/register").send({
      name: "Ana",
      lastname: "Perez",
      email: "Ana@Example.COM",
      password: "12345678",
    });

    expect(response.status).toBe(201);
    expect(response.body.token).toBe("token-de-prueba");
    expect(mockedUsers.create).toHaveBeenCalledWith(
      expect.objectContaining({ email: "ana@example.com" }),
    );
  });

  it("rechaza un registro inválido", async () => {
    const response = await request(app).post("/api/v1/user/register").send({
      name: "A",
      lastname: "Perez",
      email: "no-es-email",
      password: "123",
    });

    expect(response.status).toBe(400);
    expect(mockedUsers.create).not.toHaveBeenCalled();
  });

  it("loguea un usuario con credenciales válidas", async () => {
    const response = await request(app)
      .post("/api/v1/user/login")
      .send({ email: "ana@example.com", password: "12345678" });

    expect(response.status).toBe(200);
    expect(response.body.token).toBe("token-de-prueba");
    expect(mockedUsers.checkCredentials).toHaveBeenCalledWith({
      email: "ana@example.com",
      password: "12345678",
    });
  });
});
