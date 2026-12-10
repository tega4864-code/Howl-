"use client";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { Product, money, pctOff } from "@/lib/products";

export default function BuyBox({ p }: { p: Product }) {
  const { add } = useCart();
  const shots = [...p.images, p.lifestyle];
  const [shot, setShot] = useState(0);
  const [color, setColor] = useState(p.colors[0]);
  const [qty, setQty] = useState(1);
  const off = pctOff(p);

  return (
    <div className="pdp">
      <div className="gallery">
        <div className="thumbs">
          {shots.map((s, i) => (
            <button key={s} aria-label={`Show image ${i + 1}`} aria-pressed={shot === i} onClick={() => setShot(i)}>
              <Image src={s} alt="" width={152} height={152} sizes="76px" />
            </button>
          ))}
        </div>
        <div className="stage">
          {p.badge && <span className="badge">{p.badge}</span>}
          <Image src={shots[shot]} alt={`${p.name}, image ${shot + 1}`} width={1400} height={1400} sizes="(max-width: 1000px) 100vw, 55vw" priority />
        </div>
      </div>

      <div className="buy">
        <h1 className="display misprint">{p.name}</h1>
        <p className="tagline">{p.tagline}</p>
        <div className="price">
          <span className={`now${p.compareAt ? " sale" : ""}`}>{money(p.price)}</span>
          {p.compareAt && <s>{money(p.compareAt)}</s>}
          {off > 0 && <span className="save">You save {money(p.compareAt! - p.price)}</span>}
        </div>

        <p className="swatch-label">Colour: <span>{color.name}</span></p>
        <div className="swatches" role="group" aria-label="Choose a colour">
          {p.colors.map((c) => (
            <button key={c.name} className="swatch" style={{ background: c.hex }} aria-label={c.name} aria-pressed={c.name === color.name} onClick={() => setColor(c)} />
          ))}
        </div>

        <div className="qty-row">
          <div className="qty">
            <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <output aria-live="polite">{qty}</output>
            <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>+</button>
          </div>
          <button className="btn" onClick={() => add(p.slug, color.name, qty)}>Add to bag · {money(p.price * qty)}</button>
        </div>

        <ul className="buy-list">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>

        <div className="assure">
          <details open><summary>About {p.name}</summary><p>{p.description}</p></details>
          <details><summary>Shipping and returns</summary><p>Free standard shipping on orders over $75, delivered in 3–5 business days. Changed your mind? Return it within 60 days.</p></details>
          <details><summary>Warranty</summary><p>Every HOWL product is covered for two years against defects in materials and workmanship.</p></details>
        </div>
      </div>
    </div>
  );
}
