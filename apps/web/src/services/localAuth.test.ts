import { beforeEach, describe, expect, it } from "vitest";
import { localAuthService } from "./localAuth";

const registerData = {
  name: "Alan",
  lastname: "Valdez",
  email: "alan@example.com",
  password: "password123",
};

beforeEach(() => {
  window.localStorage.clear();
});

describe("localAuthService", () => {
  it("registra un usuario y devuelve una sesión válida", async () => {
    const result = await localAuthService.register(registerData);

    expect(result.user).toMatchObject({
      name: "Alan",
      lastname: "Valdez",
      email: "alan@example.com",
      role: "CLIENT",
    });
    expect(result.token.startsWith("local:")).toBe(true);

    const profile = await localAuthService.getProfile(result.token);
    expect(profile.email).toBe("alan@example.com");
  });

  it("normaliza el email y rechaza duplicados", async () => {
    await localAuthService.register({ ...registerData, email: "  ALAN@example.com " });

    await expect(
      localAuthService.register({ ...registerData, email: "alan@example.com" }),
    ).rejects.toThrow("El usuario ya existe");
  });

  it("inicia sesión con credenciales correctas y rechaza una incorrecta", async () => {
    await localAuthService.register(registerData);

    const result = await localAuthService.login({
      email: "alan@example.com",
      password: "password123",
    });
    expect(result.user.email).toBe("alan@example.com");

    await expect(
      localAuthService.login({
        email: "alan@example.com",
        password: "incorrecta",
      }),
    ).rejects.toThrow("Credenciales inválidas");
  });

  it("actualiza el perfil y rechaza un email en uso", async () => {
    const first = await localAuthService.register(registerData);
    await localAuthService.register({
      name: "Otro",
      lastname: "Usuario",
      email: "otro@example.com",
      password: "password123",
    });

    const updated = await localAuthService.updateProfile(first.token, {
      name: "Alan",
      lastname: "V",
      email: "nuevo@example.com",
    });
    expect(updated.email).toBe("nuevo@example.com");

    await expect(
      localAuthService.updateProfile(first.token, {
        name: "Alan",
        lastname: "V",
        email: "otro@example.com",
      }),
    ).rejects.toThrow("El correo ya está en uso");
  });

  it("cambia la contraseña y valida la contraseña actual", async () => {
    const { token } = await localAuthService.register(registerData);

    await expect(
      localAuthService.changePassword(token, {
        currentPassword: "incorrecta",
        newPassword: "nueva12345",
      }),
    ).rejects.toThrow("La contraseña actual no es correcta");

    await localAuthService.changePassword(token, {
      currentPassword: "password123",
      newPassword: "nueva12345",
    });

    await expect(
      localAuthService.login({
        email: "alan@example.com",
        password: "password123",
      }),
    ).rejects.toThrow("Credenciales inválidas");

    const result = await localAuthService.login({
      email: "alan@example.com",
      password: "nueva12345",
    });
    expect(result.user.email).toBe("alan@example.com");
  });

  it("rechaza tokens de sesión inválidos", async () => {
    await expect(localAuthService.getProfile("local:inexistente")).rejects.toThrow(
      "Sesión inválida",
    );
  });
});
