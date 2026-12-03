import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProductById } from "../services/catalog";
import { readStorage, writeStorage } from "../services/storage";
import type { Product } from "../types/catalog";
import { useToast } from "./ToastContext";

interface FavoritesContextValue {
  ids: string[];
  products: Product[];
  isFavorite: (productId: string) => boolean;
  toggle: (productId: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => readStorage<string[]>("favorites", []));
  const { showToast } = useToast();

  useEffect(() => {
    writeStorage("favorites", ids);
  }, [ids]);

  const isFavorite = useCallback((productId: string) => ids.includes(productId), [ids]);

  const toggle = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      const alreadyFavorite = ids.includes(productId);
      setIds((current) =>
        alreadyFavorite
          ? current.filter((id) => id !== productId)
          : [...current, productId],
      );
      showToast(
        alreadyFavorite
          ? `${product?.name ?? "Producto"} quitado de favoritos`
          : `${product?.name ?? "Producto"} agregado a favoritos`,
        "success",
      );
    },
    [ids, showToast],
  );

  const products = useMemo(
    () => ids.flatMap((id) => {
      const product = getProductById(id);
      return product ? [product] : [];
    }),
    [ids],
  );

  const value = useMemo(
    () => ({ ids, products, isFavorite, toggle }),
    [ids, products, isFavorite, toggle],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites debe usarse dentro de FavoritesProvider");
  return context;
}

export { FavoritesProvider, useFavorites };
