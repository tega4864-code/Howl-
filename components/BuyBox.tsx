"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { Product, money, pctOff } from "@/lib/products";
import { addBusinessDays, fmtDay } from "@/lib/pricing";
import { ReturnIcon, ShieldIcon, TruckIcon } from "./Icons";

function useDelivery() {
  const [text, setText] = useState<{ left: string; date: string } | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const cutoff = new Date(now); cutoff.setHours(16, 0, 0, 0);
      const before = now < cutoff;
      const end = before ? cutoff : new Date(cutoff.getTime() + 86400000);
      const ms = end.getTime() - now.getTime();
      const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
      setText({ left: `${h}h ${m}m`, date: fmtDay(addBusinessDays(now, before ? 2 : 3)) });
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return text;
}

export default function BuyBox({ p }: { p: Product }) {
  const { add } = useCart();
  const shots = [...p.images, p.lifestyle];
  const [shot, setShot] = useState(0);
  const [color, setColor] = useState(p.colors[0]);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [showBar, setShowBar] = useState(false);
  const buyRef = useRef<HTMLDivElement>(null);
  const delivery = useDelivery();
  const off = pctOff(p);

  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const addNow = () => add(p.slug, color.name, qty);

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
        <div
          className={`stage${zoom ? " zooming" : ""}`}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onMouseLeave={() => setZoom(null)}
        >
          {p.badge && <span className="badge">{p.badge}</span>}
          <span className="stage-count">{shot + 1} / {shots.length}</span>
          <Image
            src={shots[shot]} alt={`${p.name}, image ${shot + 1}`} width={1600} height={1600} sizes="(max-width: 1000px) 100vw, 55vw" priority
            style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%`, transform: "scale(1.8)" } : undefined}
          />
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

        <div className="qty-row" ref={buyRef}>
          <div className="qty">
            <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <output aria-live="polite">{qty}</output>
            <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>+</button>
          </div>
          <button className="btn" onClick={addNow}>Add to bag · {money(p.price * qty)}</button>
        </div>

        <div className="ship-note">
          <span className="live-dot" aria-hidden="true" />
          {delivery ? <>In stock. Order in the next <b>{delivery.left}</b> and get it by <b>{delivery.date}</b> with Express.</> : <>In stock and ready to ship.</>}
        </div>

        <div className="trust">
          <span><TruckIcon />Free shipping over $75</span>
          <span><ReturnIcon />60-day returns</span>
          <span><ShieldIcon />2-year warranty</span>
        </div>

        <ul className="buy-list">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>

        <div className="assure">
          <details open><summary>About {p.name}</summary><p>{p.description}</p></details>
          <details><summary>Shipping and returns</summary><p>Free standard shipping on orders over $75, delivered in 3–5 business days. Express and next-day options at checkout. Changed your mind? Return it within 60 days.</p></details>
          <details><summary>Warranty</summary><p>Every HOWL product is covered for two years against defects in materials and workmanship.</p></details>
        </div>
      </div>

      <div className={`sticky-buy${showBar ? " show" : ""}`} aria-hidden={!showBar}>
        <div className="wrap sticky-buy-row">
          <div className="sb-thumb"><Image src={p.images[0]} alt="" width={96} height={96} sizes="48px" /></div>
          <div className="sb-info"><b>{p.name}</b><span>{color.name} · {money(p.price)}</span></div>
          <button className="btn" tabIndex={showBar ? 0 : -1} onClick={addNow}>Add to bag</button>
        </div>
      </div>
    </div>
  );
}
