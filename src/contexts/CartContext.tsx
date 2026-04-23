import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Product } from "@/data/products";

export type CartLine = { product: Product; qty: number };

type CartCtx = {
  items: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (product: Product, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "lumistel.cart.v1";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = (product: Product, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((l) => l.product.id === product.id);
      if (found) return prev.map((l) => l.product.id === product.id ? { ...l, qty: l.qty + qty } : l);
      return [...prev, { product, qty }];
    });
    setOpen(true);
  };
  const setQty = (id: string, qty: number) =>
    setItems((prev) => qty <= 0
      ? prev.filter((l) => l.product.id !== id)
      : prev.map((l) => l.product.id === id ? { ...l, qty } : l));
  const remove = (id: string) => setItems((prev) => prev.filter((l) => l.product.id !== id));
  const clear = () => setItems([]);

  const { count, subtotal } = useMemo(() => ({
    count: items.reduce((n, l) => n + l.qty, 0),
    subtotal: items.reduce((n, l) => n + l.qty * l.product.price, 0),
  }), [items]);

  return (
    <Ctx.Provider value={{ items, count, subtotal, isOpen, open: () => setOpen(true), close: () => setOpen(false), add, setQty, remove, clear }}>
      {children}
    </Ctx.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
