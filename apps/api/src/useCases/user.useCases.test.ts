import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { USER_ROLE } from "../models/user.model";
import { userServices } from "../services/user.service";
import { userUseCases } from "./user.useCases";

vi.mock("../services/user.service", () => ({
  userServices: {
    create: vi.fn(),
    findByEmail: vi.fn(),
    findById: vi.fn(),
    list: vi.fn(),
    updateRole: vi.fn(),
    updateActive: vi.fn(),
    updateProfile: vi.fn(),
  },
}));

vi.mock("bcrypt", () => ({
  default: {
    hash: vi.fn(),
    compare: vi.fn(),
  },
}));

vi.mock("jsonwebtoken", () => ({
  default: {
    sign: vi.fn(),
    verify: vi.fn(),
  },
}));

const mockedServices = vi.mocked(userServices);
const mockedBcrypt = vi.mocked(bcrypt);
const mockedJwt = vi.mocked(jwt);

const baseUser = {
  _id: new Types.ObjectId(),
  name: "Ana",
  lastname: "Perez",
  email: "ana@example.com",
  password: "hashed-password",
  active: true,
  role: USER_ROLE.CLIENT,
};

describe("userUseCases", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.JWT_KEY = "test-secret-key-1234567890";
    mockedJwt.sign.mockReturnValue("token-de-prueba" as never);
  });

  it("rechaza un email ya registrado", async () => {
    mockedServices.findByEmail.mockResolvedValue(baseUser as never);

    await expect(
      userUseCases.create({
        name: "Ana",
        lastname: "Perez",
        email: "ana@example.com",
        password: "12345678",
        active: true,
        role: USER_ROLE.CLIENT,
      }),
    ).rejects.toMatchObject({ code: "USER-ALREADY-EXISTS", status: 400 });

    expect(mockedServices.create).not.toHaveBeenCalled();
  });

  it("crea un usuario activo, normaliza el email y devuelve token", async () => {
    mockedServices.findByEmail.mockResolvedValue(null);
    mockedBcrypt.hash.mockResolvedValue("hashed-password" as never);
    mockedServices.create.mockResolvedValue({
      ...baseUser,
      name: "  Ana  ",
      lastname: " Perez ",
      email: "ana@example.com",
    } as never);

    const result = await userUseCases.create({
      name: "  Ana  ",
      lastname: " Perez ",
      email: " Ana@Example.COM ",
      password: "12345678",
      active: false,
      role: USER_ROLE.ADMIN,
    });

    expect(mockedServices.findByEmail).toHaveBeenCalledWith("ana@example.com");
    expect(mockedBcrypt.hash).toHaveBeenCalledWith("12345678", 10);
    expect(mockedServices.create).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Ana",
        lastname: "Perez",
        email: "ana@example.com",
        password: "hashed-password",
        active: true,
        role: USER_ROLE.CLIENT,
      }),
    );
    expect(result.token).toBe("token-de-prueba");
    expect(result.user).toMatchObject({ email: "ana@example.com" });
    expect(result.user).not.toHaveProperty("password");
  });

  it("rechaza credenciales con email inexistente", async () => {
    mockedServices.findByEmail.mockResolvedValue(null);

    await expect(
      userUseCases.checkCredentials({ email: "nadie@example.com", password: "12345678" }),
    ).rejects.toMatchObject({ code: "INVALID-CREDENTIALS", status: 401 });
  });

  it("rechaza una contraseña incorrecta", async () => {
    mockedServices.findByEmail.mockResolvedValue(baseUser as never);
    mockedBcrypt.compare.mockResolvedValue(false as never);

    await expect(
      userUseCases.checkCredentials({ email: "ana@example.com", password: "incorrecta" }),
    ).rejects.toMatchObject({ code: "INVALID-CREDENTIALS", status: 401 });
  });

  it("rechaza un usuario inactivo", async () => {
    mockedServices.findByEmail.mockResolvedValue({ ...baseUser, active: false } as never);
    mockedBcrypt.compare.mockResolvedValue(true as never);

    await expect(
      userUseCases.checkCredentials({ email: "ana@example.com", password: "12345678" }),
    ).rejects.toMatchObject({ code: "USER-INACTIVE", status: 403 });
  });

  it("devuelve token y usuario con credenciales válidas", async () => {
    mockedServices.findByEmail.mockResolvedValue(baseUser as never);
    mockedBcrypt.compare.mockResolvedValue(true as never);

    const result = await userUseCases.checkCredentials({
      email: " Ana@Example.COM ",
      password: "12345678",
    });

    expect(mockedServices.findByEmail).toHaveBeenCalledWith("ana@example.com");
    expect(result.token).toBe("token-de-prueba");
    expect(result.user).toMatchObject({
      id: String(baseUser._id),
      name: "Ana",
      email: "ana@example.com",
      role: USER_ROLE.CLIENT,
    });
  });
});
