import dotenv from "dotenv";
import { z } from "zod";

const envSchema = z.object({
  MONGO_URI: z.string().min(1, "MONGO_URI es obligatoria"),
  JWT_KEY: z.string().min(16, "JWT_KEY debe tener al menos 16 caracteres"),
  FRONTEND_URL: z.string().url().optional(),
  APP_URL: z.string().url().optional(),
  PORT: z.coerce.number().int().positive().default(3001),
});

type Env = z.infer<typeof envSchema>;

function parseEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const parsed = envSchema.safeParse(source);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Configuración inválida: ${details}`);
  }
  return parsed.data;
}

function loadEnv(): Env {
  dotenv.config();
  return parseEnv();
}

export { envSchema, loadEnv, parseEnv, type Env };
