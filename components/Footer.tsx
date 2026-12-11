"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoMark, ReturnIcon, ShieldIcon, TruckIcon } from "./Icons";

const cols: { h: string; links: [string, string][] }[] = [
  { h: "Shop", links: [["Headphones", "/collections/headphones"], ["Earbuds", "/collections/earbuds"], ["Gaming", "/collections/gaming"], ["Speakers", "/collections/speakers"], ["Sale", "/collections/sale"], ["Build your kit", "/#kit"]] },
  { h: "Support", links: [["Help center", "/help"], ["Product support", "/help#support"], ["Warranty", "/help#warranty"], ["Order tracking", "/help#tracking"], ["Shipping and returns", "/help#shipping"], ["Contact us", "/help#contact"]] },
  { h: "About", links: [["About HOWL", "/about"], ["Sound for everyone", "/about#mission"], ["The Pack rewards", "/#the-pack"], ["Creators and affiliates", "/about#creators"], ["Press", "/about#press"], ["How this store was made", "/process"]] },
];

const socials = [
  { n: "TikTok", d: "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5Z" },
  { n: "Instagram", d: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.3c-.1-1.5-.4-2.8-1.5-3.9S17.2 3 15.7 3C14.2 2.9 9.8 2.9 8.3 3c-1.5.1-2.8.4-3.9 1.5S3 6.8 3 8.3c-.1 1.5-.1 5.9 0 7.4.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 5.9.1 7.4 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-5.9-.2-7.4Zm-2 9.3a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 5c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 6.7c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.6Z" },
  { n: "YouTube", d: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" },
  { n: "Facebook", d: "M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4a20 20 0 0 0-2.3-.1c-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" },
  { n: "X", d: "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" },
];

const regions = ["USA (USD $)", "Canada (CAD $)", "UK (GBP £)", "Nigeria (NGN ₦)", "Germany (EUR €)", "Australia (AUD $)"];
const pays = ["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay", "Google Pay", "Klarna"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "bad" | "done">("idle");
  const [region, setRegion] = useState(regions[0]);
  const [cookie, setCookie] = useState(false);

  useEffect(() => {
    try { setCookie(localStorage.getItem("howl-cookie-ok") !== "1"); } catch {}
  }, []);

  const signUp = (e: React.FormEvent) => {
    e.preventDefault();
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "done" : "bad");
  };

  return (
    <>
      <footer className="ft">
        <div className="ft-perks">
          <div className="wrap ft-perks-row">
            <div><TruckIcon /><span><b>Free shipping</b>On orders over $75</span></div>
            <div><ReturnIcon /><span><b>60-day returns</b>Free and easy</span></div>
            <div><ShieldIcon /><span><b>2-year warranty</b>On everything we make</span></div>
            <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg><span><b>Secure checkout</b>Done in under a minute</span></div>
          </div>
        </div>

        <div className="wrap ft-main">
          <div className="ft-pack" id="the-pack">
            <span className="ft-pack-badge"><LogoMark /> The Pack</span>
            <h2 className="display">Get louder perks</h2>
            <p>Make a free account for free shipping on every order, early access to drops, invites to HOWL shows and points on everything you buy.</p>
            <ul className="ft-pack-list"><li>15% off your first order</li><li>Birthday rewards</li><li>Members-only colourways</li></ul>
            {state === "done" ? (
              <div className="ft-done" role="status"><b>You’re in.</b> Code <span>PACK15</span> is yours for 15% off at checkout. (Demo: no email is sent.)</div>
            ) : (
              <form className="ft-form" onSubmit={signUp} noValidate>
                <label className="sr" htmlFor="ft-email">Email address</label>
                <input id="ft-email" type="email" placeholder="Your email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} aria-invalid={state === "bad"} />
                <button className="btn btn-pink" type="submit">Become a member</button>
              </form>
            )}
            {state === "bad" && <p className="ft-err" role="alert">Enter an email like name@example.com</p>}
            <div className="ft-social">
              {socials.map((s) => (
                <a key={s.n} href="#" onClick={(e) => e.preventDefault()} aria-label={`HOWL on ${s.n} (demo link)`} title={s.n}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.d} fill="currentColor" /></svg>
                </a>
              ))}
            </div>
          </div>

          <nav className="ft-cols" aria-label="Footer">
            {cols.map((c) => (
              <div key={c.h}>
                <h3>{c.h}</h3>
                <ul>{c.links.map(([t, h]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ul>
              </div>
            ))}
            <div className="ft-region">
              <h3>Region</h3>
              <label className="sr" htmlFor="ft-region">Country and currency</label>
              <div className="ft-select">
                <select id="ft-region" value={region} onChange={(e) => setRegion(e.target.value)}>
                  {regions.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
              <h3 style={{ marginTop: 22 }}>We accept</h3>
              <ul className="ft-pay">{pays.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </nav>
        </div>

        <div className="wrap">
          <div className="ft-word" aria-hidden="true">HOWL</div>
        </div>

        <div className="ft-legal">
          <div className="wrap ft-legal-row">
            <span>© {new Date().getFullYear()} HOWL Audio. A fictional brand designed and built as a portfolio project. Checkout is simulated.</span>
            <div>
              <Link href="/help#privacy">Privacy policy</Link>
              <Link href="/help#terms">Terms of use</Link>
              <Link href="/help#accessibility">Accessibility</Link>
              <button className="ft-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
            </div>
          </div>
        </div>
      </footer>

      {cookie && (
        <div className="cookie" role="region" aria-label="Cookie notice">
          <p>By using our site you agree to our <Link href="/help#privacy">cookie policy</Link>.</p>
          <button aria-label="Dismiss cookie notice" onClick={() => { setCookie(false); try { localStorage.setItem("howl-cookie-ok", "1"); } catch {} }}>✕</button>
        </div>
      )}
    </>
  );
}
