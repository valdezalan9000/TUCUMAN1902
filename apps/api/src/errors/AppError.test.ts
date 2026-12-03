import { describe, expect, it } from "vitest";
import { AppError, toAppError } from "./AppError";

describe("AppError", () => {
  it("conserva código, mensaje y estado", () => {
    const error = new AppError("PRODUCT-NOT-FOUND", "Producto no encontrado", 404);

    expect(error.code).toBe("PRODUCT-NOT-FOUND");
    expect(error.message).toBe("Producto no encontrado");
    expect(error.status).toBe(404);
  });

  it("convierte errores desconocidos en errores internos", () => {
    const error = toAppError(new Error("falló algo"));

    expect(error.code).toBe("INTERNAL-ERROR");
    expect(error.status).toBe(500);
  });
});
