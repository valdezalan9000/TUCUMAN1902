import { describe, expect, it } from "vitest";
import { parseEnv } from "./env";

describe("parseEnv", () => {
  it("aplica valores por defecto cuando la configuración es válida", () => {
    const env = parseEnv({
      MONGO_URI: "mongodb://localhost:27017/almarx-test",
      JWT_KEY: "clave-super-secreta-de-prueba",
    });

    expect(env.PORT).toBe(3001);
    expect(env.MONGO_URI).toContain("almarx-test");
  });

  it("rechaza una configuración incompleta", () => {
    expect(() => parseEnv({ MONGO_URI: "" })).toThrow(/JWT_KEY/);
  });
});
