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
import type { CartItem, Product } from "../types/catalog";
import { useToast } from "./ToastContext";

interface CartLine {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  lines: CartLine[];
  count: number;
  subtotal: number;
  discount: number;
  total: number;
  addItem: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>("cart", []),
  );
  const { showToast } = useToast();

  useEffect(() => {
    writeStorage("cart", items);
  }, [items]);

  const addItem = useCallback(
    (productId: string, quantity = 1) => {
      const product = getProductById(productId);
      if (!product || !product.available) {
        showToast("El producto no está disponible", "error");
        return;
      }

      setItems((current) => {
        const existing = current.find((item) => item.productId === productId);
        const limit = product.quantityEnabled ? 10 : 1;
        if (existing) {
          return current.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(limit, item.quantity + quantity) }
              : item,
          );
        }
        return [...current, { productId, quantity: Math.min(limit, Math.max(1, quantity)) }];
      });
      showToast(`${product.name} agregado al carrito`, "success");
    },
    [showToast],
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems((current) =>
      current.map((item) => {
        if (item.productId !== productId) return item;
        const product = getProductById(productId);
        const limit = product?.quantityEnabled ? 10 : 1;
        return { ...item, quantity: Math.min(limit, Math.max(1, quantity)) };
      }),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const lines = useMemo(
    () =>
      items.flatMap((item) => {
        const product = getProductById(item.productId);
        return product ? [{ product, quantity: item.quantity }] : [];
      }),
    [items],
  );

  const totals = useMemo(() => {
    const subtotal = lines.reduce(
      (sum, line) => sum + (line.product.previousPrice ?? line.product.price) * line.quantity,
      0,
    );
    const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
    return {
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal,
      discount: subtotal - total,
      total,
    };
  }, [lines]);

  const value = useMemo(
    () => ({ items, lines, ...totals, addItem, updateQuantity, removeItem, clear }),
    [items, lines, totals, addItem, updateQuantity, removeItem, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}

export { CartProvider, useCart };
