import { Request, Response } from "express";
import { sendError } from "../errors/errorHandler";
import { cloudinaryService } from "../services/cloudinary.service";
import { productUseCases } from "../useCases/product.useCases";
import { getParam } from "./params";

const productControllers = {
  list: async (req: Request, res: Response) => {
    try {
      const page = Math.max(Number.parseInt(req.query.page as string, 10) || 1, 1);
      const limit = Math.max(Number.parseInt(req.query.limit as string, 10) || 10, 1);
      const name = (req.query.name as string) || undefined;
      const productsFound = await productUseCases.list(page, limit, name);
      res.status(200).json(productsFound);
    } catch (error) {
      sendError(res, error);
    }
  },
  create: async (req: Request, res: Response) => {
    try {
      const image = req.file
        ? await cloudinaryService.uploadImage(req.file.buffer)
        : undefined;
      await productUseCases.create({
        ...req.body,
        createdBy_id: req.user!.id,
        ...(image ? { image } : {}),
      });
      res.status(201).json({ message: "Producto creado con éxito" });
    } catch (error) {
      sendError(res, error);
    }
  },
  getById: async (req: Request, res: Response) => {
    try {
      const productFound = await productUseCases.getById(getParam(req.params.id));
      res.status(200).json(productFound);
    } catch (error) {
      sendError(res, error);
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const updated = await productUseCases.update(getParam(req.params.id), req.body);
      res.status(200).json(updated);
    } catch (error) {
      sendError(res, error);
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      await productUseCases.deleteById(getParam(req.params.id));
      res.status(200).json({ message: "Producto borrado correctamente" });
    } catch (error) {
      sendError(res, error);
    }
  },
};

export { productControllers };
