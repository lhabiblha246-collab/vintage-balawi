"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { cleanCart, type CartLine } from "../lib/cart";
import { products } from "../lib/catalog";

type Store = {
  cart: CartLine[]; wishlist: string[]; ready: boolean;
  setQty: (ref: string, variant: number, qty: number) => void;
  toggleWish: (ref: string) => void;
};
const Ctx = createContext<Store | null>(null);
const read = (key: string): unknown => { try { return JSON.parse(localStorage.getItem(key) ?? "[]"); } catch { return []; } };
const write = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
const cleanWish = (raw: unknown) => (Array.isArray(raw) ? raw.filter((r): r is string => products.some((p) => p.ref === r)) : []);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const load = () => { setCart(cleanCart(read("vyntro-cart"), products)); setWishlist(cleanWish(read("vyntro-wishlist"))); };
    load();
    setReady(true);
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  const setQty = (ref: string, variant: number, qty: number) => {
    const rest = cart.filter((l) => !(l.ref === ref && l.variant === variant));
    const next = cleanCart(qty > 0 ? [...rest, { ref, variant, qty }] : rest, products);
    setCart(next); write("vyntro-cart", next);
  };
  const toggleWish = (ref: string) => {
    const next = wishlist.includes(ref) ? wishlist.filter((r) => r !== ref) : [...wishlist, ref];
    setWishlist(next); write("vyntro-wishlist", next);
  };
  return <Ctx.Provider value={{ cart, wishlist, ready, setQty, toggleWish }}>{children}</Ctx.Provider>;
}

export function useStore() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useStore needs StoreProvider");
  return value;
}
