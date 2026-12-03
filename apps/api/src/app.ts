import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import { connectDB } from "./config/connectDb";
import { errorHandler, notFoundHandler } from "./errors/errorHandler";
import { v1Router } from "./routes/v1.router";

type CreateAppOptions = {
  skipDbCheck?: boolean;
};

function createApp({ skipDbCheck = false }: CreateAppOptions = {}) {
  const app = express();
  const localFrontendUrl = "http://localhost:5173";
  const configuredFrontendUrl = process.env.FRONTEND_URL ?? process.env.APP_URL;
  const allowedOrigins = new Set(
    [localFrontendUrl, configuredFrontendUrl]
      .filter((origin): origin is string => Boolean(origin))
      .map((origin) => origin.replace(/\/$/, "")),
  );

  app.use(express.json());
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.has(origin.replace(/\/$/, ""))) {
          return callback(null, true);
        }
        return callback(new Error("Origen no permitido por CORS"));
      },
    }),
  );

  const healthCheck = (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
  };
  app.get("/health", healthCheck);
  app.get("/api/v1/health", healthCheck);

  if (!skipDbCheck) {
    app.use(async (_req: Request, res: Response, next: NextFunction) => {
      try {
        await connectDB();
        next();
      } catch {
        res.status(503).json({ message: "Base de datos no disponible" });
      }
    });
  }

  app.use("/api/v1", v1Router);
  app.use(v1Router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

const app = createApp();

export { createApp };
export default app;
