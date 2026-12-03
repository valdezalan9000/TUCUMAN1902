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

type ProductDTO = z.infer<typeof productSchema>;
type SearchDTO = z.infer<typeof searchSchema>;

export {
  CURRENCIES,
  PRODUCT_CATEGORIES,
  productSchema,
  searchSchema,
  type ProductDTO,
  type SearchDTO,
};
