import { readStorage, writeStorage } from "./storage";
import type {
  AuthResponse,
  AuthUser,
  ChangePasswordPayload,
  LoginPayload,
  RegisterPayload,
  UpdateProfilePayload,
} from "../types/auth";

const USERS_KEY = "auth-users";
const TOKEN_PREFIX = "local:";

interface StoredUser extends AuthUser {
  passwordHash: string;
  active: boolean;
}

function readUsers(): StoredUser[] {
  return readStorage<StoredUser[]>(USERS_KEY, []);
}

function writeUsers(users: StoredUser[]): void {
  writeStorage(USERS_KEY, users);
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function createId(): string {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function hashPassword(password: string): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (subtle) {
    const digest = await subtle.digest("SHA-256", new TextEncoder().encode(password));
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  let hash = 5381;
  for (let index = 0; index < password.length; index += 1) {
    hash = (hash * 33) ^ password.charCodeAt(index);
  }
  return `fallback-${(hash >>> 0).toString(16)}`;
}

function toAuthUser(user: StoredUser): AuthUser {
  return {
    id: user.id,
    name: user.name,
    lastname: user.lastname,
    email: user.email,
    role: user.role,
  };
}

function getTokenId(token: string): string {
  return token.startsWith(TOKEN_PREFIX) ? token.slice(TOKEN_PREFIX.length) : "";
}

async function register(payload: RegisterPayload): Promise<AuthResponse> {
  const email = normalizeEmail(payload.email);
  const users = readUsers();
  if (users.some((user) => user.email === email)) {
    throw new Error("El usuario ya existe");
  }

  const storedUser: StoredUser = {
    id: createId(),
    name: payload.name.trim(),
    lastname: payload.lastname.trim(),
    email,
    role: "CLIENT",
    active: true,
    passwordHash: await hashPassword(payload.password),
  };

  writeUsers([...users, storedUser]);

  return {
    message: "Usuario creado con éxito",
    token: `${TOKEN_PREFIX}${storedUser.id}`,
    user: toAuthUser(storedUser),
  };
}

async function login(payload: LoginPayload): Promise<AuthResponse> {
  const email = normalizeEmail(payload.email);
  const users = readUsers();
  const storedUser = users.find((user) => user.email === email);
  if (!storedUser) {
    throw new Error("Credenciales inválidas");
  }
  if (!storedUser.active) {
    throw new Error("El usuario está inactivo");
  }

  const passwordHash = await hashPassword(payload.password);
  if (passwordHash !== storedUser.passwordHash) {
    throw new Error("Credenciales inválidas");
  }

  return {
    message: "Usuario logueado correctamente",
    token: `${TOKEN_PREFIX}${storedUser.id}`,
    user: toAuthUser(storedUser),
  };
}

async function getProfile(token: string): Promise<AuthUser> {
  const id = getTokenId(token);
  const storedUser = readUsers().find((user) => user.id === id);
  if (!storedUser) {
    throw new Error("Sesión inválida");
  }
  return toAuthUser(storedUser);
}

async function updateProfile(
  token: string,
  payload: UpdateProfilePayload,
): Promise<AuthUser> {
  const id = getTokenId(token);
  const users = readUsers();
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) {
    throw new Error("Sesión inválida");
  }

  const email = normalizeEmail(payload.email);
  const duplicated = users.some(
    (user, userIndex) => userIndex !== index && user.email === email,
  );
  if (duplicated) {
    throw new Error("El correo ya está en uso");
  }

  const updatedUser: StoredUser = {
    ...users[index],
    name: payload.name.trim(),
    lastname: payload.lastname.trim(),
    email,
  };

  const nextUsers = [...users];
  nextUsers[index] = updatedUser;
  writeUsers(nextUsers);

  return toAuthUser(updatedUser);
}

async function changePassword(
  token: string,
  payload: ChangePasswordPayload,
): Promise<void> {
  const id = getTokenId(token);
  const users = readUsers();
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) {
    throw new Error("Sesión inválida");
  }

  const currentHash = await hashPassword(payload.currentPassword);
  if (currentHash !== users[index].passwordHash) {
    throw new Error("La contraseña actual no es correcta");
  }

  const newHash = await hashPassword(payload.newPassword);
  if (newHash === users[index].passwordHash) {
    throw new Error("La nueva contraseña debe ser diferente a la actual");
  }

  const nextUsers = [...users];
  nextUsers[index] = { ...users[index], passwordHash: newHash };
  writeUsers(nextUsers);
}

const localAuthService = {
  login,
  register,
  getProfile,
  updateProfile,
  changePassword,
};

export { localAuthService };
