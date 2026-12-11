"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Product, money, pctOff } from "@/lib/products";
import { useCart } from "./CartProvider";

export default function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const off = pctOff(p);
  const { add } = useCart();
  const [color, setColor] = useState(p.colors[0]);
  const alt = p.images[1] ?? p.lifestyle;
  const href = `/products/${p.slug}`;

  return (
    <div className="card">
      <div className="card-media">
        <Link href={href} aria-label={p.name} className="card-media-link">
          {p.badge && <span className="badge">{p.badge}</span>}
          {off > 0 && <span className="badge off">−{off}%</span>}
          <Image className="img-a" src={p.images[0]} alt={p.name} width={800} height={800} sizes="(max-width: 720px) 50vw, 25vw" priority={priority} />
          <Image className="img-b" src={alt} alt="" width={800} height={800} sizes="(max-width: 720px) 50vw, 25vw" />
        </Link>
        <button className="quick-add" onClick={() => add(p.slug, color.name)} aria-label={`Add ${p.name} in ${color.name} to bag`}>
          <span className="qa-plus" aria-hidden="true">+</span><span className="qa-text">Quick add</span>
        </button>
      </div>
      <div className="dots" role="group" aria-label="Colours">
        {p.colors.map((c) => (
          <button key={c.name} style={{ background: c.hex }} title={c.name} aria-label={c.name} aria-pressed={c.name === color.name} onClick={() => setColor(c)} />
        ))}
        <span className="dot-name">{color.name}</span>
      </div>
      <Link href={href}><h3 className="card-name">{p.name}</h3></Link>
      <p className="card-tag">{p.tagline}</p>
      <div className="price">
        <span className={`now${p.compareAt ? " sale" : ""}`}>{money(p.price)}</span>
        {p.compareAt && <s>{money(p.compareAt)}</s>}
      </div>
    </div>
  );
}
