import { body } from "express-validator";
import { CURRENCY } from "../models/product.model";

const validateProductBody = [
  body("name")
    .notEmpty()
    .withMessage("El campo nombre es obligatorio")
    .bail()
    .isLength({ min: 2, max: 200 })
    .withMessage("El nombre debe tener entre 2 y 200 caracteres"),
  body("price")
    .notEmpty()
    .withMessage("El campo precio es obligatorio")
    .bail()
    .isNumeric()
    .withMessage("El precio debe ser numérico")
    .bail()
    .custom((value) => Number(value) >= 0)
    .withMessage("El precio no puede ser negativo"),
  body("currency")
    .notEmpty()
    .withMessage("El campo moneda es obligatorio")
    .bail()
    .isIn(Object.values(CURRENCY))
    .withMessage("La moneda debe ser ARS o USD"),
  body("stock")
    .notEmpty()
    .withMessage("El campo stock es obligatorio")
    .bail()
    .isInt({ min: 0 })
    .withMessage("El stock debe ser un entero mayor o igual a cero"),
  body("active")
    .notEmpty()
    .withMessage("El campo activo es obligatorio")
    .bail()
    .isBoolean()
    .withMessage("El campo activo debe ser booleano"),
  body("category_id")
    .notEmpty()
    .withMessage("El campo categoría es obligatorio")
    .bail()
    .isMongoId()
    .withMessage("El campo categoría debe ser un MongoId"),
];

const validateProductUpdate = [
  body("name").optional().isLength({ min: 2, max: 200 }),
  body("price").optional().isNumeric().custom((value) => Number(value) >= 0),
  body("currency").optional().isIn(Object.values(CURRENCY)),
  body("stock").optional().isInt({ min: 0 }),
  body("active").optional().isBoolean(),
  body("category_id").optional().isMongoId(),
];

export { validateProductBody, validateProductUpdate };
