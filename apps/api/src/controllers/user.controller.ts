import { Request, Response } from "express";
import { sendError } from "../errors/errorHandler";
import { USER_ROLE } from "../models/user.model";
import { userUseCases } from "../useCases/user.useCases";
import { getParam } from "./params";

const userControllers = {
  create: async (req: Request, res: Response) => {
    try {
      const result = await userUseCases.create(req.body);
      res.status(201).json({ message: "Usuario creado con éxito", ...result });
    } catch (error) {
      sendError(res, error);
    }
  },
  checkCredentials: async (req: Request, res: Response) => {
    try {
      const result = await userUseCases.checkCredentials(req.body);
      res.status(200).json({ message: "Usuario logueado correctamente", ...result });
    } catch (error) {
      sendError(res, error);
    }
  },
  getProfile: async (req: Request, res: Response) => {
    try {
      const user = await userUseCases.getProfile(req.user!.id);
      res.status(200).json(user);
    } catch (error) {
      sendError(res, error);
    }
  },
  updateProfile: async (req: Request, res: Response) => {
    try {
      const user = await userUseCases.updateProfile(req.user!.id, {
        name: req.body.name,
        lastname: req.body.lastname,
      });
      res.status(200).json(user);
    } catch (error) {
      sendError(res, error);
    }
  },
  list: async (_req: Request, res: Response) => {
    try {
      const users = await userUseCases.list();
      res.status(200).json(users);
    } catch (error) {
      sendError(res, error);
    }
  },
  updateRole: async (req: Request, res: Response) => {
    try {
      const user = await userUseCases.updateRole(
        req.user!.id,
        getParam(req.params.id),
        req.body.role as USER_ROLE,
      );
      res.status(200).json(user);
    } catch (error) {
      sendError(res, error);
    }
  },
  updateActive: async (req: Request, res: Response) => {
    try {
      const user = await userUseCases.updateActive(
        req.user!.id,
        getParam(req.params.id),
        req.body.active,
      );
      res.status(200).json(user);
    } catch (error) {
      sendError(res, error);
    }
  },
  deactivate: async (req: Request, res: Response) => {
    try {
      const user = await userUseCases.deactivate(req.user!.id, getParam(req.params.id));
      res.status(200).json(user);
    } catch (error) {
      sendError(res, error);
    }
  },
};

export { userControllers };
