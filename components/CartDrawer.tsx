"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartProvider";
import { CloseIcon } from "./Icons";
import { getProduct, money, products } from "@/lib/products";
import { FREE_SHIP, hasKit } from "@/lib/pricing";

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, subtotal, count, toast, add } = useCart();
  const kit = hasKit(lines);
  const kitSave = kit ? Math.round(subtotal * 15) / 100 : 0;
  const net = subtotal - kitSave;
  const left = Math.max(0, FREE_SHIP - net);
  const inBag = new Set(lines.map((l) => l.slug));
  const upsell = products.filter((p) => !inBag.has(p.slug) && p.price < 70).sort((a, b) => a.price - b.price).slice(0, 2);

  return (
    <>
      {toast && !open && <div className="toast" role="status">{toast}</div>}
      {open && (
        <>
          <div className="scrim" onClick={() => setOpen(false)} />
          <aside className="drawer" role="dialog" aria-label="Your bag">
            <div className="drawer-head">
              <h2 className="display">Your bag <sup>{count}</sup></h2>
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
                  {left > 0 ? <>You’re <b>{money(left)}</b> away from free shipping</> : <b>Free shipping unlocked</b>}
                  <div className="meter"><i style={{ width: `${Math.min(100, (net / FREE_SHIP) * 100)}%` }} /></div>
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
                          <div className="line-ctrl">
                            <div className="qty">
                              <button aria-label="Decrease quantity" onClick={() => setQty(l.slug, l.color, l.qty - 1)}>−</button>
                              <output aria-live="polite">{l.qty}</output>
                              <button aria-label="Increase quantity" onClick={() => setQty(l.slug, l.color, l.qty + 1)}>+</button>
                            </div>
                            <button className="remove" onClick={() => setQty(l.slug, l.color, 0)}>Remove</button>
                          </div>
                        </div>
                        <b>{money(p.price * l.qty)}</b>
                      </div>
                    );
                  })}
                  {upsell.length > 0 && (
                    <div className="upsell">
                      <p>Goes well with your order</p>
                      {upsell.map((u) => (
                        <div className="upsell-row" key={u.slug}>
                          <Image src={u.images[0]} alt="" width={96} height={96} sizes="48px" />
                          <span><b>{u.name}</b><small>{money(u.price)}</small></span>
                          <button className="btn btn-ghost btn-sm" onClick={() => add(u.slug, u.colors[0].name, 1, false)}>Add</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="drawer-foot">
                  {kit && <div className="kit-applied">Kit discount: 15% off <b>−{money(kitSave)}</b></div>}
                  <div className="subtotal"><span>Subtotal</span><span>{money(net)}</span></div>
                  <small>Shipping and taxes calculated at checkout.</small>
                  <Link href="/checkout" className="btn btn-block btn-lg" onClick={() => setOpen(false)}>Check out securely</Link>
                </div>
              </>
            )}
          </aside>
        </>
      )}
    </>
  );
}
