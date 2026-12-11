import { getProduct } from "./products";
import type { Line } from "@/components/CartProvider";

export const FREE_SHIP = 75;
export const TAX_RATE = 0.075;

export const shippingOptions = [
  { id: "standard", name: "Standard", detail: "3–5 business days", price: 6.99, days: 5 },
  { id: "express", name: "Express", detail: "1–2 business days", price: 14.99, days: 2 },
  { id: "rush", name: "Next day", detail: "Order before 4pm", price: 24.99, days: 1 },
] as const;
export type ShipId = (typeof shippingOptions)[number]["id"];

export const promoCodes: Record<string, { label: string; pct: number }> = {
  HOWL10: { label: "HOWL10: 10% off", pct: 0.1 },
  PACK15: { label: "PACK15: 15% off for members", pct: 0.15 },
};

/** Bag holds headphones, earbuds and a speaker → kit discount. */
export function hasKit(lines: Line[]) {
  const cats = new Set(lines.map((l) => getProduct(l.slug)?.category));
  return cats.has("headphones") && cats.has("earbuds") && cats.has("speakers");
}

export function priceBag(lines: Line[], ship: ShipId = "standard", code?: string) {
  const subtotal = round(lines.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0));
  const kit = hasKit(lines) ? round(subtotal * 0.15) : 0;
  const promo = code && promoCodes[code] && !kit ? round(subtotal * promoCodes[code].pct) : 0;
  const discounted = subtotal - kit - promo;
  const opt = shippingOptions.find((o) => o.id === ship)!;
  const shipping = ship === "standard" && discounted >= FREE_SHIP ? 0 : opt.price;
  const tax = round(discounted * TAX_RATE);
  const total = round(discounted + shipping + tax);
  return { subtotal, kit, promo, shipping, tax, total };
}

export function addBusinessDays(from: Date, days: number) {
  const d = new Date(from);
  let added = 0;
  while (added < days) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) added++;
  }
  return d;
}

export const fmtDay = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const round = (n: number) => Math.round(n * 100) / 100;
