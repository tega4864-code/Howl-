"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/products";

export type Line = { slug: string; color: string; qty: number };

type Cart = {
  lines: Line[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, color: string, qty?: number) => void;
  setQty: (slug: string, color: string, qty: number) => void;
  toast: string | null;
};

const Ctx = createContext<Cart | null>(null);
const KEY = "howl-bag-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  }, [lines]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const add = useCallback((slug: string, color: string, qty = 1) => {
    setLines((ls) => {
      const hit = ls.find((l) => l.slug === slug && l.color === color);
      if (hit) return ls.map((l) => (l === hit ? { ...l, qty: l.qty + qty } : l));
      return [...ls, { slug, color, qty }];
    });
    setOpen(true);
    const p = getProduct(slug);
    setToast(`Added ${p?.name} to your bag`);
    setTimeout(() => setToast(null), 2200);
  }, []);

  const setQty = useCallback((slug: string, color: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => !(l.slug === slug && l.color === color)) : ls.map((l) => (l.slug === slug && l.color === color ? { ...l, qty } : l))));
  }, []);

  const value = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines, count, subtotal, open, setOpen, add, setQty, toast };
  }, [lines, open, add, setQty, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
