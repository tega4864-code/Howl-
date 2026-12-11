import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { LogoMark } from "@/components/Icons";
import { products } from "@/lib/products";
import { WfCart, WfCollection, WfHomeDesktop, WfHomeMobile, WfProduct } from "@/components/Wireframes";

export const metadata = { title: "Case study: designing HOWL" };

const teardown = [
  { b: "Announcement bar", p: "One line for the current promo, linked to the sale.", k: "Kept, in brand blue" },
  { b: "Mega menu by category", p: "Headphones, Earbuds, Gaming, Speakers, each with sub-links and featured products.", k: "Kept, simplified to 2 link lists + 2 image cards" },
  { b: "Full-bleed hero + trust strip", p: "Big campaign image, one offer, two buttons; shipping, warranty and returns underneath.", k: "Kept; hero became the riso duotone" },
  { b: "Two promo tiles", p: "Side-by-side offers with a headline and a button.", k: "Kept" },
  { b: "Product carousel", p: "Cards with name, tagline, sale price, discount and colour swatches.", k: "Kept as a scroll-snap rail" },
  { b: "Collections + collabs", p: "Links into gift guides and artist/brand collaborations.", k: "Became category tiles + one collab band" },
  { b: "Editorial tiles", p: "Blog and team-rider stories to give the brand a culture.", k: "Kept" },
  { b: "Loyalty banner", p: "Free account → free shipping, early access, rewards.", k: "Renamed The Pack" },
];

const palette = [
  { n: "Riso Blue", h: "#2733FF", u: "Primary ink: hero, links, focus" },
  { n: "Flare Pink", h: "#FF48B0", u: "Second ink: misprint, sale, badges" },
  { n: "Ink", h: "#000000", u: "Type, borders, buttons" },
  { n: "Paper", h: "#FFFFFF", u: "Background" },
  { n: "Concrete", h: "#EBEBE8", u: "Product image wells" },
];

export default function Process() {
  return (
    <>
      <section className="cs-hero">
        <div className="wrap">
          <h1 className="display h1 misprint">Making HOWL</h1>
          <p className="lede" style={{ marginTop: 20 }}>
            A full e-commerce concept, from a teardown of a market-leading audio store to a deployed Next.js site. This page documents each
            step: research, brand, information architecture, wireframes, design system and build.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <Link className="btn" href="/">View the live store</Link>
            <a className="btn btn-ghost" href="#wireframes">Jump to wireframes</a>
          </div>
        </div>
      </section>

      <section className="cs-step" id="research">
        <div className="wrap">
          <div className="cs-intro">
            <div><span className="num">Step 1</span><h2 className="display h2">Teardown</h2></div>
            <div>
              <p>Reference: skullcandy.com, a youth-culture audio brand selling headphones, earbuds, gaming headsets and speakers.</p>
              <p>I mapped every homepage section and the product page anatomy to understand what the store needs to do: push one hero offer, get people into a category fast, and sell on bass, colour choice and price.</p>
            </div>
          </div>
          <div className="board" id="board-teardown">
            <div className="teardown">
              {teardown.map((t, i) => <div className="td" key={t.b}><b>{i + 1}. {t.b}</b><p>{t.p}</p><em>{t.k}</em></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="cs-step" id="brand">
        <div className="wrap">
          <div className="cs-intro">
            <div><span className="num">Step 2</span><h2 className="display h2">Brand</h2></div>
            <div>
              <p><b>HOWL</b>: loud, a little feral, at home at skate spots and basement shows. The reference brand lives in black and white; I wanted HOWL to look like a two-colour risograph gig poster instead.</p>
              <p>The memorable move is the misprint: every big headline carries a pink shadow slightly off-register, like a second ink layer, and photos are printed as blue duotones. Everything else stays quiet.</p>
            </div>
          </div>
          <div className="board" id="board-brand">
            <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", background: "#fff", border: "1px solid var(--line)", borderRadius: 6, padding: 28, marginBottom: 16 }}>
              <span className="logo logo-xl"><LogoMark />HOWL</span>
              <p style={{ margin: 0, color: "var(--mute)", maxWidth: "40ch" }}>Mark: a moon (blue) overprinted with a second moon (pink), cut by three sound waves. Wordmark set in Big Shoulders Display Black.</p>
            </div>
            <div className="palette">
              {palette.map((c) => <div className="chipc" key={c.n}><i style={{ background: c.h }} /><div><b>{c.n}</b>{c.h}<br /><span style={{ color: "var(--mute)" }}>{c.u}</span></div></div>)}
            </div>
            <div className="typespec">
              <div>
                <p style={{ margin: "0 0 8px", color: "var(--mute)", fontSize: 13 }}>Display: Big Shoulders Display, 900</p>
                <p className="display misprint" style={{ fontSize: 72 }}>Feel the low end</p>
                <p style={{ margin: "10px 0 0", fontSize: 13, color: "var(--mute)" }}>Condensed like stencilled venue signage. Set tight (0.86 leading), uppercase, only at headline sizes.</p>
              </div>
              <div>
                <p style={{ margin: "0 0 8px", color: "var(--mute)", fontSize: 13 }}>Text: Instrument Sans, 400–700</p>
                <p style={{ fontSize: 22, fontWeight: 600, margin: "0 0 8px" }}>Two haptic drivers react to the low end of whatever you play.</p>
                <p style={{ margin: 0, color: "var(--mute)" }}>Plain and readable at 15–19 px, so the display face can be loud without the page becoming noisy. Scale: 13 / 15 / 18 / 30 / 44 / 84 / 168.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-step" id="sitemap">
        <div className="wrap">
          <div className="cs-intro">
            <div><span className="num">Step 3</span><h2 className="display h2">Sitemap and flow</h2></div>
            <div><p>Four product categories plus a sale view, all sharing one collection template, and twelve products sharing one product template. The main flow is three clicks from landing to bag.</p></div>
          </div>
          <div className="board" id="board-sitemap">
            <div className="sitemap">
              <div className="sm-node root">Home</div>
              <div className="sm-vline" />
              <div className="sm-row">
                {[["Headphones", "Rumble Pro · Rumble Evo · Drift ANC · Tape Deck"], ["Earbuds", "Pulse 360 ANC · Pulse Sport · Pebble"], ["Gaming", "PLYR 9 · PLYR 5"], ["Speakers", "Block Mini · Block XL · Capsule"], ["Sale / Shop all", "Filtered views of all 12"]].map(([t, s]) => (
                  <div className="sm-col" key={t}><div className="sm-node">{t}</div><div className="sm-sub">{s}</div></div>
                ))}
              </div>
            </div>
            <div className="flow">
              <div className="sm-node">Land on hero</div><span>→</span><div className="sm-node">Category or product card</div><span>→</span><div className="sm-node">Pick colour + qty</div><span>→</span><div className="sm-node">Add to bag (drawer)</div><span>→</span><div className="sm-node">Checkout</div>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-step" id="wireframes">
        <div className="wrap">
          <div className="cs-intro">
            <div><span className="num">Step 4</span><h2 className="display h2">Wireframes</h2></div>
            <div>
              <p>Greyscale, no brand, no copy: just structure and priority. Layout follows the reference closely so the comparison is fair. The differences are in the PDP, where feature rows alternate image and colour blocks, and in the cart, which opens as a drawer with a free-shipping meter.</p>
            </div>
          </div>
          <div className="board">
            <div className="wf-pair">
              <div><WfHomeDesktop /><p className="wf-cap">Home, desktop</p></div>
              <div><WfHomeMobile /><p className="wf-cap">Home, mobile</p><div style={{ height: 24 }} /><WfCart /><p className="wf-cap">Cart drawer</p></div>
            </div>
            <div style={{ height: 32 }} />
            <div className="wf-pair" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div><WfCollection /><p className="wf-cap">Collection</p></div>
              <div><WfProduct /><p className="wf-cap">Product page</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-step" id="system">
        <div className="wrap">
          <div className="cs-intro">
            <div><span className="num">Step 5</span><h2 className="display h2">Design system</h2></div>
            <div><p>A small kit that every page is built from. Radii follow hierarchy: pills for actions, 8 px for imagery, none for full-width bands. No drop shadows: separation comes from 2 px ink rules, like a printed page.</p></div>
          </div>
          <div className="board" id="board-system">
            <div className="components">
              <div><h5>Buttons</h5><span className="btn">Add to bag</span><span className="btn btn-ghost">Shop all</span><span className="btn btn-light" style={{ borderColor: "#000" }}>Shop the sale</span></div>
              <div><h5>Chips and badges</h5><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><span className="chip" aria-current="page">Headphones</span><span className="chip">Earbuds</span></div><div style={{ display: "flex", gap: 8, position: "relative", height: 30 }}><span className="badge" style={{ position: "static" }}>New</span><span className="badge off" style={{ position: "static" }}>−36%</span></div></div>
              <div><h5>Price</h5><div className="price" style={{ fontSize: 22 }}><span className="now sale">$139.99</span><s>$219.99</s></div><div className="price" style={{ fontSize: 22 }}><span className="now">$179.99</span></div></div>
              <div><h5>Colour swatches</h5><div className="swatches">{["#16161a", "#2733ff", "#e6e1d6", "#ff48b0"].map((h, i) => <span key={h} className="swatch" aria-pressed={i === 0} style={{ background: h, display: "inline-block", boxShadow: i === 0 ? "0 0 0 2px #000" : undefined }} />)}</div></div>
              <div style={{ gridColumn: "span 2" }}><h5>Product card</h5><div style={{ maxWidth: 260 }}><ProductCard p={products[0]} /></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-step" id="checkout">
        <div className="wrap">
          <div className="cs-intro">
            <div><span className="num">Step 6</span><h2 className="display h2">Checkout</h2></div>
            <div>
              <p>Version 2 adds a working checkout simulation, built to be fast: one page, three short steps, and an express option that finishes in a single tap. A live timer shows how long it took, and the confirmation page reports it.</p>
              <p>Speed comes from removing decisions, not hiding them: address suggestions fill four fields at once, free shipping is pre-selected when you qualify, discounts apply automatically for kits, and errors appear inline next to the field that needs fixing.</p>
            </div>
          </div>
          <div className="board" id="board-checkout">
            <div className="cs-flow">
              <div><b>1 tap</b><p>Express pay with saved address and card goes from bag to confirmed order.</p></div>
              <div><b>3 steps</b><p>Details, delivery, payment on one page. Finished steps collapse into a one-line recap with Edit.</p></div>
              <div><b>4 fields → 1</b><p>Picking an address suggestion fills street, city, state and ZIP together.</p></div>
              <div><b>0 surprises</b><p>Order summary, shipping and tax stay visible and update live as you choose.</p></div>
            </div>
          </div>
          <div className="notice" style={{ marginTop: 16 }}>Payment is simulated: the form only accepts the test card flow, nothing is charged and no data leaves the browser.</div>
        </div>
      </section>

      <section className="cs-step" id="build">
        <div className="wrap">
          <div className="cs-intro">
            <div><span className="num">Step 7</span><h2 className="display h2">Build and ship</h2></div>
            <div>
              <p>Next.js App Router with TypeScript. Every collection and product page is statically generated from one product data file, so adding a product is one object, not a new page.</p>
              <p>The bag is a React context saved to localStorage. Images are self-hosted Unsplash photography served through next/image (AVIF/WebP, responsive sizes). Deployed on Vercel.</p>
              <p>Accessibility: visible focus rings, keyboard-closable menus and drawer, labelled controls, and reduced-motion support.</p>
            </div>
          </div>
          <div className="notice">HOWL is fictional. Products, specs and the Concrete Wave collab are invented for this concept, and checkout is intentionally disabled.</div>
        </div>
      </section>
    </>
  );
}
