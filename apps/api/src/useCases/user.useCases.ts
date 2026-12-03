import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { HydratedDocument, isValidObjectId } from "mongoose";
import { AppError } from "../errors/AppError";
import { USER_ROLE, User } from "../models/user.model";
import { userServices } from "../services/user.service";

dotenv.config();

interface AuthUser {
  id: string;
  name: string;
  lastname: string;
  email: string;
  role: USER_ROLE;
}

interface AuthResult {
  token: string;
  user: AuthUser;
}

function userNotFound(): AppError {
  return new AppError("USER-NOT-FOUND", "Usuario no encontrado", 404);
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function toAuthUser(user: HydratedDocument<User>): AuthUser {
  return {
    id: String(user._id),
    name: user.name,
    lastname: user.lastname,
    email: user.email,
    role: user.role ?? USER_ROLE.CLIENT,
  };
}

function signToken(user: HydratedDocument<User>): string {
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
      id: user._id,
      name: user.name,
      lastname: user.lastname,
      email: user.email,
      role: user.role ?? USER_ROLE.CLIENT,
    },
    jwtSecret,
    { expiresIn: "1h" },
  );
}

const userUseCases = {
  create: async (user: User): Promise<AuthResult> => {
    const email = normalizeEmail(user.email);
    const userExists = await userServices.findByEmail(email);
    if (userExists) {
      throw new AppError("USER-ALREADY-EXISTS", "El usuario ya existe", 400);
    }

    const passwordHashed = await bcrypt.hash(user.password, 10);
    const created = await userServices.create({
      ...user,
      name: user.name.trim(),
      lastname: user.lastname.trim(),
      email,
      password: passwordHashed,
      role: USER_ROLE.CLIENT,
      active: true,
    });

    return { token: signToken(created), user: toAuthUser(created) };
  },
  checkCredentials: async (
    userCredentials: Pick<User, "email" | "password">,
  ): Promise<AuthResult> => {
    const userExists = await userServices.findByEmail(
      normalizeEmail(userCredentials.email),
    );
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

    return { token: signToken(userExists), user: toAuthUser(userExists) };
  },
  getProfile: async (id: string) => {
    if (!isValidObjectId(id)) throw userNotFound();
    const user = await userServices.findById(id);
    if (!user) throw userNotFound();
    return toAuthUser(user);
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
