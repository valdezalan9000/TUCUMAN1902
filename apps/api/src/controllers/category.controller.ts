import { Request, Response } from "express";
import { sendError } from "../errors/errorHandler";
import { categoryUseCases } from "../useCases/category.useCases";
import { getParam } from "./params";

const categoryControllers = {
  list: async (_req: Request, res: Response) => {
    try {
      const categoriesFound = await categoryUseCases.list();
      res.status(200).json(categoriesFound);
    } catch (error) {
      sendError(res, error);
    }
  },
  create: async (req: Request, res: Response) => {
    try {
      await categoryUseCases.create(req.body);
      res.status(201).json({ message: "Categoría creada con éxito" });
    } catch (error) {
      sendError(res, error);
    }
  },
  getById: async (req: Request, res: Response) => {
    try {
      const categoryFound = await categoryUseCases.getById(getParam(req.params.id));
      res.status(200).json(categoryFound);
    } catch (error) {
      sendError(res, error);
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const updated = await categoryUseCases.update(getParam(req.params.id), req.body);
      res.status(200).json(updated);
    } catch (error) {
      sendError(res, error);
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      await categoryUseCases.deleteById(getParam(req.params.id));
      res.status(200).json({ message: "Categoría borrada correctamente" });
    } catch (error) {
      sendError(res, error);
    }
  },
};

export { categoryControllers };
