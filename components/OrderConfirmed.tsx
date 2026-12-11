"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getProduct, money } from "@/lib/products";
import type { Line } from "./CartProvider";

type Order = {
  id: string; placedAt: string; seconds: number; via: "card" | "pass"; lines: Line[];
  totals: { subtotal: number; kit: number; promo: number; shipping: number; tax: number; total: number };
  contact: { email: string; first: string; last: string; address: string; apt: string; city: string; region: string; zip: string; country: string };
  ship: { name: string; eta: string };
  card: { brand: string; last4: string };
};

export default function OrderConfirmed() {
  const [o, setO] = useState<Order | null | undefined>(undefined);
  useEffect(() => {
    try { const raw = sessionStorage.getItem("howl-last-order"); setO(raw ? JSON.parse(raw) : null); } catch { setO(null); }
  }, []);

  if (o === undefined) return <div className="ck-loading">Loading your order…</div>;
  if (o === null) {
    return (
      <div className="wrap ck-empty">
        <h1 className="display h2 misprint">No recent order</h1>
        <p className="lede">Orders show here right after checkout. Add something to your bag to try it.</p>
        <Link className="btn btn-lg" href="/checkout">Go to checkout</Link>
      </div>
    );
  }

  const placed = new Date(o.placedAt);
  const steps = [
    { t: "Order confirmed", d: placed.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) + " today", done: true },
    { t: "Packed", d: "Within 24 hours", done: false },
    { t: "Shipped", d: "Tracking link by email", done: false },
    { t: "Delivered", d: o.ship.eta, done: false },
  ];
  const mins = Math.floor(o.seconds / 60), secs = o.seconds % 60;

  return (
    <div className="ok">
      <section className="ok-hero">
        <div className="grain" aria-hidden="true" />
        <div className="wrap ok-hero-in">
          <div className="stamp" aria-hidden="true">✓</div>
          <p className="ok-id">Order {o.id}</p>
          <h1 className="display h1 reveal">Thanks, {o.contact.first}</h1>
          <p className="ok-lead">Your order is confirmed and arriving by <b>{o.ship.eta}</b>. A receipt would go to {o.contact.email} (this demo doesn’t send email).</p>
          <div className="speed">
            <span>Checkout completed in</span>
            <strong className="display">{mins > 0 ? `${mins}m ${secs}s` : `${secs} seconds`}</strong>
            <span>{o.via === "pass" ? "using one-tap HOWL Pass" : "from opening checkout to paying"}</span>
          </div>
        </div>
      </section>

      <div className="wrap ok-grid">
        <div>
          <h2 className="display h3">What happens next</h2>
          <ol className="timeline">
            {steps.map((s) => <li key={s.t} className={s.done ? "done" : ""}><b>{s.t}</b><span>{s.d}</span></li>)}
          </ol>
          <div className="ok-cards">
            <div><h3>Delivery</h3><p>{o.contact.first} {o.contact.last}<br />{o.contact.address}{o.contact.apt && `, ${o.contact.apt}`}<br />{o.contact.city} {o.contact.region} {o.contact.zip}<br />{o.contact.country}</p><p className="ok-sub">{o.ship.name} shipping</p></div>
            <div><h3>Payment</h3><p>{o.card.brand} ending in {o.card.last4}</p><p className="ok-sub">Test card, nothing was charged</p></div>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <Link className="btn btn-lg" href="/collections/all">Keep shopping</Link>
            <Link className="btn btn-ghost btn-lg" href="/process">See how this store was made</Link>
          </div>
        </div>
        <aside className="ck-summary">
          <div className="ck-lines">
            {o.lines.map((l) => {
              const p = getProduct(l.slug)!;
              return (
                <div className="ck-line" key={l.slug + l.color}>
                  <div className="ck-thumb"><Image src={p.images[0]} alt="" width={128} height={128} sizes="64px" /><span>{l.qty}</span></div>
                  <div><b>{p.name}</b><small>{l.color}</small></div>
                  <b>{money(p.price * l.qty)}</b>
                </div>
              );
            })}
          </div>
          <dl className="ck-totals">
            <div><dt>Subtotal</dt><dd>{money(o.totals.subtotal)}</dd></div>
            {o.totals.kit > 0 && <div className="disc"><dt>Kit discount</dt><dd>−{money(o.totals.kit)}</dd></div>}
            {o.totals.promo > 0 && <div className="disc"><dt>Discount code</dt><dd>−{money(o.totals.promo)}</dd></div>}
            <div><dt>Shipping</dt><dd>{o.totals.shipping === 0 ? "Free" : money(o.totals.shipping)}</dd></div>
            <div><dt>Tax</dt><dd>{money(o.totals.tax)}</dd></div>
            <div className="grand"><dt>Paid</dt><dd><small>USD</small> {money(o.totals.total)}</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
