import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { isValidObjectId } from "mongoose";
import { AppError } from "../errors/AppError";
import { USER_ROLE, User } from "../models/user.model";
import { userServices } from "../services/user.service";

dotenv.config();

function userNotFound(): AppError {
  return new AppError("USER-NOT-FOUND", "Usuario no encontrado", 404);
}

const userUseCases = {
  create: async (user: User) => {
    const userExists = await userServices.findByEmail(user.email);
    if (userExists) {
      throw new AppError("USER-ALREADY-EXISTS", "El usuario ya existe", 400);
    }

    const passwordHashed = await bcrypt.hash(user.password, 10);
    await userServices.create({
      ...user,
      password: passwordHashed,
      role: USER_ROLE.CLIENT,
      active: false,
    });
  },
  checkCredentials: async (
    userCredentials: Pick<User, "email" | "password">,
  ) => {
    const userExists = await userServices.findByEmail(userCredentials.email);
    if (!userExists) {
      throw new AppError("INVALID-CREDENTIALS", "Credenciales inválidas", 401);
    }

    const checkPassword = await bcrypt.compare(
      userCredentials.password,
      userExists.password,
    );
    if (!checkPassword) {
      throw new AppError("INVALID-CREDENTIALS", "Credenciales inválidas", 401);
    }
    if (!userExists.active) {
      throw new AppError("USER-INACTIVE", "El usuario está inactivo", 403);
    }

    const jwtSecret = process.env.JWT_KEY;
    if (!jwtSecret || jwtSecret.length < 16) {
      throw new AppError(
        "JWT-NOT-CONFIGURED",
        "El servidor no tiene configurada la autenticación",
        500,
      );
    }

    return jwt.sign(
      {
        id: userExists._id,
        name: userExists.name,
        lastname: userExists.lastname,
        email: userExists.email,
        role: userExists.role ?? USER_ROLE.CLIENT,
      },
      jwtSecret,
      { expiresIn: "1h" },
    );
  },
  getProfile: async (id: string) => {
    if (!isValidObjectId(id)) throw userNotFound();
    const user = await userServices.findById(id);
    if (!user) throw userNotFound();
    return user;
  },
  updateProfile: async (id: string, data: Partial<Pick<User, "name" | "lastname">>) => {
    if (!isValidObjectId(id)) throw userNotFound();
    if (
      (data.name !== undefined && data.name.trim().length < 2) ||
      (data.lastname !== undefined && data.lastname.trim().length < 2)
    ) {
      throw new AppError("INVALID-PROFILE", "Los datos personales no son válidos", 400);
    }
    const updated = await userServices.updateProfile(id, data);
    if (!updated) throw userNotFound();
    return updated;
  },
  list: async () => {
    return await userServices.list();
  },
  updateRole: async (actorId: string, id: string, role: USER_ROLE) => {
    if (actorId === id) {
      throw new AppError("CANNOT-UPDATE-SELF", "No podés modificar tu propio rol", 400);
    }
    if (!isValidObjectId(id)) throw userNotFound();
    if (!Object.values(USER_ROLE).includes(role)) {
      throw new AppError("INVALID-ROLE", "Rol inválido", 400);
    }
    const user = await userServices.updateRole(id, role);
    if (!user) throw userNotFound();
    return user;
  },
  updateActive: async (actorId: string, id: string, active: boolean) => {
    if (actorId === id) {
      throw new AppError("CANNOT-UPDATE-SELF", "No podés modificar tu propio estado", 400);
    }
    if (!isValidObjectId(id)) throw userNotFound();
    if (typeof active !== "boolean") {
      throw new AppError("INVALID-ACTIVE", "El campo active debe ser booleano", 400);
    }
    const user = await userServices.updateActive(id, active);
    if (!user) throw userNotFound();
    return user;
  },
  deactivate: async (actorId: string, id: string) => {
    return await userUseCases.updateActive(actorId, id, false);
  },
};

export { userUseCases };
