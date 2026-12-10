"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartProvider";
import { CloseIcon } from "./Icons";
import { getProduct, money } from "@/lib/products";

const FREE_SHIP = 75;

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, subtotal, count, toast } = useCart();
  const left = Math.max(0, FREE_SHIP - subtotal);

  return (
    <>
      {toast && !open && <div className="toast" role="status">{toast}</div>}
      {open && (
        <>
          <div className="scrim" onClick={() => setOpen(false)} />
          <aside className="drawer" role="dialog" aria-label="Your bag">
            <div className="drawer-head">
              <h2 className="display">Your bag ({count})</h2>
              <button className="icon-btn" aria-label="Close bag" onClick={() => setOpen(false)}><CloseIcon /></button>
            </div>
            {lines.length === 0 ? (
              <div className="drawer-empty">
                <p className="display h3">Nothing in here yet</p>
                <p style={{ margin: 0, color: "var(--mute)" }}>Start with our best seller, or browse everything.</p>
                <Link href="/products/rumble-pro" className="btn" onClick={() => setOpen(false)}>Shop Rumble Pro</Link>
                <Link href="/collections/all" className="btn btn-ghost" onClick={() => setOpen(false)}>Shop all</Link>
              </div>
            ) : (
              <>
                <div className="ship-meter">
                  {left > 0 ? <>Add <b>{money(left)}</b> more for free shipping</> : <b>You’ve unlocked free shipping</b>}
                  <div className="meter"><i style={{ width: `${Math.min(100, (subtotal / FREE_SHIP) * 100)}%` }} /></div>
                </div>
                <div className="lines">
                  {lines.map((l) => {
                    const p = getProduct(l.slug);
                    if (!p) return null;
                    return (
                      <div className="line" key={l.slug + l.color}>
                        <Link href={`/products/${p.slug}`} className="thumb" onClick={() => setOpen(false)}>
                          <Image src={p.images[0]} alt={p.name} width={168} height={168} sizes="84px" />
                        </Link>
                        <div>
                          <h4>{p.name}</h4>
                          <small>{l.color}</small>
                          <div className="qty">
                            <button aria-label="Decrease quantity" onClick={() => setQty(l.slug, l.color, l.qty - 1)}>−</button>
                            <output aria-live="polite">{l.qty}</output>
                            <button aria-label="Increase quantity" onClick={() => setQty(l.slug, l.color, l.qty + 1)}>+</button>
                          </div>
                          <button className="remove" onClick={() => setQty(l.slug, l.color, 0)}>Remove</button>
                        </div>
                        <b>{money(p.price * l.qty)}</b>
                      </div>
                    );
                  })}
                </div>
                <div className="drawer-foot">
                  <div className="subtotal"><span>Subtotal</span><span>{money(subtotal)}</span></div>
                  <small>Taxes and shipping are calculated at checkout.</small>
                  <Link href="/checkout" className="btn btn-block" onClick={() => setOpen(false)}>Check out</Link>
                </div>
              </>
            )}
          </aside>
        </>
      )}
    </>
  );
}
