"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { BagIcon, CloseIcon, LogoMark, MenuIcon, SearchIcon, UserIcon } from "./Icons";
import { products, money } from "@/lib/products";

type Menu = { label: string; href: string; shop: [string, string][]; more: [string, string][]; features: { title: string; href: string; img: string }[] };

const menus: Menu[] = [
  {
    label: "Headphones", href: "/collections/headphones",
    shop: [["Shop all headphones", "/collections/headphones"], ["Haptic bass", "/products/rumble-pro"], ["Noise cancelling", "/products/drift-anc"], ["Wired", "/products/tape-deck"]],
    more: [["Sale", "/collections/sale"], ["New arrivals", "/products/drift-anc"], ["Compare models", "/collections/headphones"]],
    features: [{ title: "Rumble Pro", href: "/products/rumble-pro", img: "/img/rumble-pro-1.jpg" }, { title: "Drift ANC", href: "/products/drift-anc", img: "/img/drift-1.jpg" }],
  },
  {
    label: "Earbuds", href: "/collections/earbuds",
    shop: [["Shop all earbuds", "/collections/earbuds"], ["Noise cancelling", "/products/pulse-360-anc"], ["Sport", "/products/pulse-sport"], ["Everyday", "/products/pebble"]],
    more: [["Sale", "/collections/sale"], ["Find your fit", "/collections/earbuds"]],
    features: [{ title: "Pulse 360 ANC", href: "/products/pulse-360-anc", img: "/img/pulse-1.jpg" }, { title: "Pulse Sport", href: "/products/pulse-sport", img: "/img/sport-1.jpg" }],
  },
  {
    label: "Gaming", href: "/collections/gaming",
    shop: [["Shop all gaming", "/collections/gaming"], ["Wireless", "/products/plyr-9"], ["Wired", "/products/plyr-5"]],
    more: [["Sale", "/collections/sale"]],
    features: [{ title: "PLYR 9", href: "/products/plyr-9", img: "/img/plyr9-1.jpg" }, { title: "Set up to win", href: "/collections/gaming", img: "/img/plyr-desk.jpg" }],
  },
  {
    label: "Speakers", href: "/collections/speakers",
    shop: [["Shop all speakers", "/collections/speakers"], ["Portable", "/products/block-mini"], ["Party", "/products/block-xl"], ["Desk", "/products/capsule"]],
    more: [["Sale", "/collections/sale"]],
    features: [{ title: "Block XL", href: "/products/block-xl", img: "/img/block-xl-1.jpg" }, { title: "Block Mini", href: "/products/block-mini", img: "/img/block-mini-1.jpg" }],
  },
];

export default function Header() {
  const { count, setOpen } = useCart();
  const [mega, setMega] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const path = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setMega(null); setMobile(false); setSearch(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMega(null); setSearch(false); setMobile(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const hits = q.trim().length > 0
    ? products.filter((p) => (p.name + " " + p.category + " " + p.tagline).toLowerCase().includes(q.toLowerCase()))
    : products.filter((p) => p.badge === "Best seller" || p.badge === "New");

  const openMenu = (i: number) => { if (closeTimer.current) clearTimeout(closeTimer.current); setMega(i); };
  const closeSoon = () => { closeTimer.current = setTimeout(() => setMega(null), 120); };

  if (path.startsWith("/checkout")) {
    return (
      <header className="ck-header">
        <div className="wrap ck-header-row">
          <Link href="/" className="logo" aria-label="HOWL home"><LogoMark />HOWL</Link>
          <span className="ck-secure">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
            Secure checkout
          </span>
          <Link href="/collections/all" className="ck-back">Back to store</Link>
        </div>
      </header>
    );
  }

  return (
    <>
      <div className="announce">Holiday drop is live: up to 40% off haptic bass. <Link href="/collections/sale">Shop the sale</Link></div>
      <header className="header" onMouseLeave={closeSoon}>
        <div className="wrap header-row">
          <button className="icon-btn menu-toggle" aria-label="Open menu" onClick={() => setMobile(true)}><MenuIcon /></button>
          <Link href="/" className="logo" aria-label="HOWL home"><LogoMark />HOWL</Link>
          <nav aria-label="Main">
            <ul className="nav">
              {menus.map((m, i) => (
                <li key={m.label} onMouseEnter={() => openMenu(i)}>
                  <button className="nav-link" aria-expanded={mega === i} onClick={() => setMega(mega === i ? null : i)}>{m.label}</button>
                </li>
              ))}
              <li onMouseEnter={() => setMega(null)}><Link className="nav-link" href="/collections/all">Shop all</Link></li>
              <li onMouseEnter={() => setMega(null)}><Link className="nav-link sale" href="/collections/sale">Sale</Link></li>
              <li onMouseEnter={() => setMega(null)}><Link className="nav-link" href="/process">Case study</Link></li>
            </ul>
          </nav>
          <div className="tools">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearch(true)}><SearchIcon /></button>
            <Link className="icon-btn" aria-label="Account" href="/#the-pack"><UserIcon /></Link>
            <button className="icon-btn" aria-label={`Bag, ${count} items`} onClick={() => setOpen(true)}>
              <BagIcon />{count > 0 && <span className="count">{count}</span>}
            </button>
          </div>
        </div>
        {mega !== null && (
          <div className="mega" onMouseEnter={() => openMenu(mega)}>
            <div className="mega-grid">
              <div><h4>Shop</h4><ul>{menus[mega].shop.map(([t, h]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ul></div>
              <div><h4>Explore</h4><ul>{menus[mega].more.map(([t, h]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ul></div>
              <div className="mega-feature">
                {menus[mega].features.map((f) => (
                  <Link key={f.title} href={f.href} className="mega-card">
                    <Image src={f.img} alt="" width={600} height={450} sizes="320px" />
                    <span>{f.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {mobile && (
        <div className="mobile-nav" role="dialog" aria-label="Menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Link href="/" className="logo"><LogoMark />HOWL</Link>
            <button className="icon-btn" aria-label="Close menu" onClick={() => setMobile(false)}><CloseIcon /></button>
          </div>
          <ul>
            {menus.map((m) => <li key={m.label}><Link href={m.href}>{m.label}</Link></li>)}
            <li><Link href="/collections/all">Shop all</Link></li>
            <li><Link href="/collections/sale" style={{ color: "var(--pink)" }}>Sale</Link></li>
            <li><Link href="/process">Case study</Link></li>
          </ul>
        </div>
      )}

      {search && (
        <>
          <div className="scrim" onClick={() => setSearch(false)} />
          <div className="search" role="dialog" aria-label="Search">
            <div className="wrap">
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <label className="sr" htmlFor="q">Search products</label>
                <input id="q" autoFocus placeholder="Search gear" value={q} onChange={(e) => setQ(e.target.value)} />
                <button className="icon-btn" aria-label="Close search" onClick={() => setSearch(false)}><CloseIcon /></button>
              </div>
              <p style={{ color: "var(--mute)", margin: "16px 0 0", fontSize: 14 }}>{q ? `${hits.length} result${hits.length === 1 ? "" : "s"}` : "Popular right now"}</p>
              <div className="search-results">
                {hits.map((p) => (
                  <Link key={p.slug} href={`/products/${p.slug}`} className="search-hit">
                    <Image src={p.images[0]} alt="" width={128} height={128} sizes="64px" />
                    <span><b>{p.name}</b><br /><small>{money(p.price)}</small></span>
                  </Link>
                ))}
                {hits.length === 0 && <p>No gear matches “{q}”. Try “bass”, “earbuds” or “speaker”.</p>}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
