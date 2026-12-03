import { Router } from "express";
import { userControllers } from "../controllers/user.controller";
import { authorizeRoles, verifyToken } from "../middleware/jwt";
import { validator } from "../middleware/validator";
import { USER_ROLE } from "../models/user.model";
import { body } from "express-validator";

const userRouter = Router();

const registerValidator = [
  body("name").trim().notEmpty().withMessage("El nombre es obligatorio"),
  body("lastname").trim().notEmpty().withMessage("El apellido es obligatorio"),
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("El correo no es válido"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres"),
];

const loginValidator = [
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("El correo no es válido"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres"),
];

userRouter.post("/", registerValidator, validator, userControllers.create);
userRouter.post("/register", registerValidator, validator, userControllers.create);
userRouter.post("/login", loginValidator, validator, userControllers.checkCredentials);
userRouter.get("/me", verifyToken, userControllers.getProfile);
userRouter.patch(
  "/me",
  verifyToken,
  [
    body("name").optional().isLength({ min: 2, max: 80 }),
    body("lastname").optional().isLength({ min: 2, max: 80 }),
  ],
  validator,
  userControllers.updateProfile,
);
userRouter.get(
  "/",
  verifyToken,
  authorizeRoles(USER_ROLE.ADMIN),
  userControllers.list,
);
userRouter.patch(
  "/:id/role",
  verifyToken,
  authorizeRoles(USER_ROLE.ADMIN),
  userControllers.updateRole,
);
userRouter.patch(
  "/:id/active",
  verifyToken,
  authorizeRoles(USER_ROLE.ADMIN),
  userControllers.updateActive,
);
userRouter.delete(
  "/:id",
  verifyToken,
  authorizeRoles(USER_ROLE.ADMIN),
  userControllers.deactivate,
);

export { userRouter };
