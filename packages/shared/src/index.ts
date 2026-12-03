import { z } from "zod";

const CURRENCIES = ["ARS", "USD"] as const;

const PRODUCT_CATEGORIES = [
  "juegos-ps",
  "juegos-xbox",
  "juegos-pc",
  "juegos-steam",
  "juegos-nintendo",
  "membresias",
  "gift-cards",
] as const;

const productSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  category: z.string(),
  platform: z.string(),
  price: z.number().nonnegative(),
  previousPrice: z.number().nonnegative().optional(),
  currency: z.enum(CURRENCIES),
  available: z.boolean(),
});

const searchSchema = z.object({
  query: z.string().trim().max(120),
});

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Ingresá tu correo")
    .email("Ingresá un correo válido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "El nombre debe tener al menos 2 caracteres")
      .max(80, "El nombre es demasiado largo"),
    lastname: z
      .string()
      .trim()
      .min(2, "El apellido debe tener al menos 2 caracteres")
      .max(80, "El apellido es demasiado largo"),
    email: z
      .string()
      .trim()
      .min(1, "Ingresá tu correo")
      .email("Ingresá un correo válido"),
    password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(80, "El nombre es demasiado largo"),
  lastname: z
    .string()
    .trim()
    .min(2, "El apellido debe tener al menos 2 caracteres")
    .max(80, "El apellido es demasiado largo"),
  email: z
    .string()
    .trim()
    .min(1, "Ingresá tu correo")
    .email("Ingresá un correo válido"),
});

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
    newPassword: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "La nueva contraseña debe ser diferente a la actual",
    path: ["newPassword"],
  });

type ProductDTO = z.infer<typeof productSchema>;
type SearchDTO = z.infer<typeof searchSchema>;
type LoginDTO = z.infer<typeof loginSchema>;
type RegisterDTO = z.infer<typeof registerSchema>;
type UpdateProfileDTO = z.infer<typeof updateProfileSchema>;
type ChangePasswordDTO = z.infer<typeof changePasswordSchema>;

export {
  CURRENCIES,
  PRODUCT_CATEGORIES,
  productSchema,
  searchSchema,
  loginSchema,
  registerSchema,
  updateProfileSchema,
  changePasswordSchema,
  type ProductDTO,
  type SearchDTO,
  type LoginDTO,
  type RegisterDTO,
  type UpdateProfileDTO,
  type ChangePasswordDTO,
};
