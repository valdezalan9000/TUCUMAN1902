import { apiRequest } from "./api";
import type {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "../types/auth";

function login(payload: LoginPayload) {
  return apiRequest<AuthResponse>("/api/v1/user/login", {
    method: "POST",
    body: payload,
  });
}

function register(payload: RegisterPayload) {
  return apiRequest<AuthResponse>("/api/v1/user/register", {
    method: "POST",
    body: payload,
  });
}

function getProfile(token: string) {
  return apiRequest<AuthUser>("/api/v1/user/me", { token });
}

const authService = { login, register, getProfile };

export { authService };
