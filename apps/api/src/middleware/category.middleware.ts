import { body } from "express-validator";

const validateCategoryCreate = [
  body("name")
    .notEmpty()
    .withMessage("El campo name es obligatorio")
    .bail()
    .isLength({ min: 2, max: 60 })
    .withMessage("El nombre debe tener entre 2 y 60 caracteres"),
  body("description")
    .notEmpty()
    .withMessage("El campo description es obligatorio")
    .bail()
    .isLength({ min: 2, max: 300 })
    .withMessage("La descripción debe tener entre 2 y 300 caracteres"),
  body("active")
    .notEmpty()
    .withMessage("El campo active es obligatorio")
    .bail()
    .isBoolean()
    .withMessage("El campo active debe ser booleano"),
];

const validateCategoryUpdate = [
  body("name").optional().isLength({ min: 2, max: 60 }),
  body("description").optional().isLength({ min: 2, max: 300 }),
  body("active").optional().isBoolean(),
];

export { validateCategoryCreate, validateCategoryUpdate };
