"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getProduct } from "@/lib/products";

export type Line = { slug: string; color: string; qty: number };

type Cart = {
  lines: Line[];
  count: number;
  subtotal: number;
  ready: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, color: string, qty?: number, openDrawer?: boolean) => void;
  addMany: (items: Line[]) => void;
  setQty: (slug: string, color: string, qty: number) => void;
  clear: () => void;
  toast: string | null;
};

const Ctx = createContext<Cart | null>(null);
const KEY = "howl-bag-v1";

function merge(ls: Line[], items: Line[]) {
  const out = [...ls];
  for (const it of items) {
    const i = out.findIndex((l) => l.slug === it.slug && l.color === it.color);
    if (i >= 0) out[i] = { ...out[i], qty: out[i].qty + it.qty };
    else out.push(it);
  }
  return out;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  }, [lines, ready]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const say = useCallback((msg: string) => {
    setToast(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const add = useCallback((slug: string, color: string, qty = 1, openDrawer = true) => {
    setLines((ls) => merge(ls, [{ slug, color, qty }]));
    if (openDrawer) setOpen(true);
    say(`Added ${getProduct(slug)?.name} to your bag`);
  }, [say]);

  const addMany = useCallback((items: Line[]) => {
    setLines((ls) => merge(ls, items));
    setOpen(true);
    say(`Added ${items.length} items to your bag`);
  }, [say]);

  const setQty = useCallback((slug: string, color: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => !(l.slug === slug && l.color === color)) : ls.map((l) => (l.slug === slug && l.color === color ? { ...l, qty } : l))));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines, count, subtotal, ready, open, setOpen, add, addMany, setQty, clear, toast };
  }, [lines, ready, open, add, addMany, setQty, clear, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
