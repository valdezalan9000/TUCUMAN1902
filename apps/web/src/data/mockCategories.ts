import type { Category } from "../types/catalog";

const mockCategories: Omit<Category, "count">[] = [
  {
    slug: "juegos-ps",
    name: "Juegos PlayStation",
    description: "Lanzamientos y clásicos para PS5.",
    accent: "#00A7E0",
  },
  {
    slug: "juegos-xbox",
    name: "Juegos Xbox",
    description: "Títulos para Xbox Series X|S.",
    accent: "#1E88E5",
  },
  {
    slug: "juegos-pc",
    name: "Juegos PC",
    description: "Ediciones completas para tu computadora.",
    accent: "#7FD4F5",
  },
  {
    slug: "juegos-steam",
    name: "Juegos Steam",
    description: "Claves y saldo para tu biblioteca Steam.",
    accent: "#00BCD4",
  },
  {
    slug: "juegos-nintendo",
    name: "Juegos Nintendo",
    description: "Aventuras para Nintendo Switch.",
    accent: "#4FC3F7",
  },
  {
    slug: "membresias",
    name: "Membresías",
    description: "Suscripciones de juegos, streaming y música.",
    accent: "#0288D1",
  },
  {
    slug: "gift-cards",
    name: "Gift cards y recargas",
    description: "Saldo digital para tus plataformas favoritas.",
    accent: "#26C6DA",
  },
];

export { mockCategories };
