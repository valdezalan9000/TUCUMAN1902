import { Router } from "express";
import { productControllers } from "../controllers/product.controller";
import { authorizeRoles, verifyToken } from "../middleware/jwt";
import {
  validateProductBody,
  validateProductUpdate,
} from "../middleware/product.middleware";
import { uploadProductImage } from "../middleware/upload.middleware";
import { validator } from "../middleware/validator";
import { USER_ROLE } from "../models/user.model";
import { categoryRouter } from "./category.router";
import { chatRouter } from "./chat.router";
import { orderRouter } from "./order.router";
import { paymentRouter } from "./payment.router";
import { userRouter } from "./user.router";

const v1Router = Router();

v1Router.use("/user", userRouter);
v1Router.post(
  "/product",
  verifyToken,
  authorizeRoles(USER_ROLE.ADMIN),
  uploadProductImage,
  validateProductBody,
  validator,
  productControllers.create,
);
v1Router.get("/product/:id", productControllers.getById);
v1Router.patch(
  "/product/:id",
  verifyToken,
  authorizeRoles(USER_ROLE.ADMIN),
  validateProductUpdate,
  validator,
  productControllers.update,
);
v1Router.delete(
  "/product/:id",
  verifyToken,
  authorizeRoles(USER_ROLE.ADMIN),
  productControllers.delete,
);
v1Router.get("/product", productControllers.list);
v1Router.use("/category", categoryRouter);
v1Router.use("/chat", chatRouter);
v1Router.use("/order", orderRouter);
v1Router.use("/payment", paymentRouter);

export { v1Router };
