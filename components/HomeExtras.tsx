"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { getProduct, money, products } from "@/lib/products";

export function HeroCard() {
  const p = getProduct("rumble-pro")!;
  const { add } = useCart();
  return (
    <div className="hero-card">
      <Link href="/products/rumble-pro" className="hero-card-img"><Image src={p.images[0]} alt="Rumble Pro headphones" width={240} height={240} sizes="120px" priority /></Link>
      <div>
        <Link href="/products/rumble-pro" className="hero-card-name">Rumble Pro</Link>
        <div className="price"><span className="now sale">{money(p.price)}</span><s>{money(p.compareAt!)}</s></div>
        <button className="btn btn-sm" onClick={() => add(p.slug, p.colors[0].name)}>Add to bag</button>
      </div>
    </div>
  );
}

export function Marquee() {
  const items = ["Free shipping over $75", "Holiday drop: up to 40% off", "60-day returns", "2-year warranty", "Build a kit, save 15%"];
  const row = (
    <div className="mq-row" aria-hidden="true">
      {items.map((t) => <span key={t}>{t}<i>✶</i></span>)}
    </div>
  );
  return (
    <div className="marquee">
      <p className="sr">{items.join(". ")}</p>
      <div className="mq-track">{row}{row}</div>
    </div>
  );
}

const slots = [
  { key: "headphones", label: "Headphones", use: "For the commute and long sessions" },
  { key: "earbuds", label: "Earbuds", use: "For the gym and your pocket" },
  { key: "speakers", label: "Speaker", use: "For the room and the park" },
] as const;

export function KitBuilder() {
  const { addMany } = useCart();
  const [pick, setPick] = useState<Record<string, string>>({ headphones: "rumble-evo", earbuds: "pulse-360-anc", speakers: "block-mini" });
  const chosen = slots.map((s) => getProduct(pick[s.key])!);
  const full = chosen.reduce((n, p) => n + p.price, 0);
  const save = Math.round(full * 0.15 * 100) / 100;

  return (
    <section className="kit" id="kit">
      <div className="wrap">
        <div className="kit-head">
          <h2 className="display h2">Build your kit</h2>
          <p>Pick one of each. Headphones, earbuds and a speaker in the same bag take 15% off everything, applied at checkout.</p>
        </div>
        <div className="kit-grid">
          {slots.map((s, i) => {
            const options = products.filter((p) => p.category === s.key);
            const cur = chosen[i];
            return (
              <div className="kit-slot" key={s.key}>
                <div className="kit-slot-top"><b>{s.label}</b><span>{s.use}</span></div>
                <div className="kit-img"><Image src={cur.images[0]} alt={cur.name} width={500} height={500} sizes="(max-width: 900px) 100vw, 30vw" /></div>
                <div className="kit-options" role="radiogroup" aria-label={`Choose ${s.label.toLowerCase()}`}>
                  {options.map((o) => (
                    <button key={o.slug} role="radio" aria-checked={o.slug === cur.slug} onClick={() => setPick((pk) => ({ ...pk, [s.key]: o.slug }))}>
                      <span>{o.name}</span><span>{money(o.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="kit-total">
            <span className="kit-plus" aria-hidden="true">=</span>
            <div className="kit-thumbs" aria-hidden="true">{chosen.map((p) => <span key={p.slug}><Image src={p.images[0]} alt="" width={128} height={128} sizes="64px" /></span>)}</div>
            <p>Your kit: {chosen.map((p) => p.name).join(", ")}</p>
            <s>{money(full)}</s>
            <strong className="display">{money(full - save)}</strong>
            <span className="kit-save">You save {money(save)}</span>
            <button className="btn btn-light btn-block" onClick={() => addMany(chosen.map((p) => ({ slug: p.slug, color: p.colors[0].name, qty: 1 })))}>Add kit to bag</button>
          </div>
        </div>
      </div>
    </section>
  );
}
