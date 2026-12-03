import type { ErrorRequestHandler, RequestHandler, Response } from "express";
import { toAppError } from "./AppError";

const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
};

function sendError(res: Response, error: unknown): Response {
  const appError = toAppError(error);
  return res.status(appError.status).json({
    code: appError.code,
    message: appError.message,
  });
}

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const appError = toAppError(error);
  if (appError.status >= 500) {
    console.error(error);
  }
  res.status(appError.status).json({
    code: appError.code,
    message: appError.message,
  });
};

export { errorHandler, notFoundHandler, sendError };
