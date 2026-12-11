"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, LogoMark } from "./Icons";

const support: [string, string][] = [["Help Center", "/help"], ["Product Support", "/help#support"], ["Warranty", "/help#warranty"], ["Order Tracking", "/help#tracking"], ["Contact Us", "/help#contact"]];
const about: [string, string][] = [["About", "/about"], ["Sound for Everyone", "/about#mission"], ["The Pack Rewards", "/about#pack"], ["Affiliates + Creators", "/about#creators"], ["Press Releases", "/about#press"]];

const socials = [
  { n: "TikTok", d: "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5Z" },
  { n: "Instagram", d: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.3c-.1-1.5-.4-2.8-1.5-3.9S17.2 3 15.7 3C14.2 2.9 9.8 2.9 8.3 3c-1.5.1-2.8.4-3.9 1.5S3 6.8 3 8.3c-.1 1.5-.1 5.9 0 7.4.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 5.9.1 7.4 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-5.9-.2-7.4Zm-2 9.3a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 5c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 6.7c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.6Z" },
  { n: "YouTube", d: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" },
  { n: "Facebook", d: "M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4a20 20 0 0 0-2.3-.1c-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" },
  { n: "X", d: "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" },
];

type A11y = { big: boolean; contrast: boolean; still: boolean; links: boolean };
const A11Y_KEY = "howl-a11y";

export default function Footer() {
  const path = usePathname();
  const [cookie, setCookie] = useState(false);
  const [tab, setTab] = useState(false);
  const [modal, setModal] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "bad" | "done">("idle");
  const [panel, setPanel] = useState(false);
  const [a11y, setA11y] = useState<A11y>({ big: false, contrast: false, still: false, links: false });

  useEffect(() => {
    try {
      setCookie(localStorage.getItem("howl-cookie-ok") !== "1");
      setTab(localStorage.getItem("howl-ship-tab") !== "closed");
      const saved = localStorage.getItem(A11Y_KEY);
      if (saved) setA11y(JSON.parse(saved));
    } catch {}
    const onHash = () => { if (location.hash === "#the-pack") setModal(true); };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    el.classList.toggle("a11y-big", a11y.big);
    el.classList.toggle("a11y-contrast", a11y.contrast);
    el.classList.toggle("a11y-still", a11y.still);
    el.classList.toggle("a11y-links", a11y.links);
    try { localStorage.setItem(A11Y_KEY, JSON.stringify(a11y)); } catch {}
  }, [a11y]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setModal(false); setPanel(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeModal = () => { setModal(false); if (location.hash === "#the-pack") history.replaceState(null, "", location.pathname); };
  const signUp = (e: React.FormEvent) => { e.preventDefault(); setState(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "done" : "bad"); };
  const inCheckout = path.startsWith("/checkout");
  const toggles: [keyof A11y, string, string][] = [
    ["big", "Larger text", "Scales the whole page up"],
    ["contrast", "High contrast", "Removes textures and boosts contrast"],
    ["still", "Stop animations", "Pauses motion and scrolling text"],
    ["links", "Highlight links", "Underlines every link"],
  ];

  return (
    <>
      <footer className="ft2">
        <div className="ft2-main">
          <div className="wrap ft2-grid">
            <div className="ft2-brand">
              <Link href="/" className="logo ft2-logo" aria-label="HOWL home"><LogoMark />HOWL</Link>
              <div className="ft2-social">
                {socials.map((s) => (
                  <a key={s.n} href="#" onClick={(e) => e.preventDefault()} aria-label={`HOWL on ${s.n}`} title={s.n}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.d} fill="currentColor" /></svg>
                  </a>
                ))}
              </div>
            </div>
            <nav aria-label="Support"><ul>{support.map(([t, h]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ul></nav>
            <nav aria-label="About"><ul>{about.map(([t, h]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ul></nav>
          </div>
        </div>
        <div className="ft2-legal">
          <p>© {new Date().getFullYear()}, <Link href="/">HOWL</Link></p>
          <p className="ft2-legal-links">
            <Link href="/help#privacy">Privacy Policy</Link>
            <Link href="/help#terms">Terms of Use</Link>
            <Link href="/help#accessibility">Accessibility Statement</Link>
          </p>
          <p className="ft2-note">HOWL is a fictional brand built as a portfolio project. Checkout is simulated.</p>
        </div>
      </footer>

      {!inCheckout && (
        <>
          {cookie && (
            <div className="ck-bar2" role="region" aria-label="Cookie notice">
              <p>By using our site you agree to our <Link href="/help#privacy">Cookie Policy</Link>.</p>
              <button aria-label="Dismiss cookie notice" onClick={() => { setCookie(false); try { localStorage.setItem("howl-cookie-ok", "1"); } catch {} }}>✕</button>
            </div>
          )}

          {tab && !modal && (
            <div className={`ship-tab${cookie ? " up" : ""}`}>
              <button className="ship-tab-open" onClick={() => setModal(true)}>Get free shipping</button>
              <button className="ship-tab-x" aria-label="Hide free shipping offer" onClick={() => { setTab(false); try { localStorage.setItem("howl-ship-tab", "closed"); } catch {} }}>
                <CloseIcon />
              </button>
            </div>
          )}

          <button className={`a11y-btn${cookie ? " up" : ""}`} aria-label="Accessibility options" aria-expanded={panel} onClick={() => setPanel((v) => !v)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2.2" fill="currentColor" /><path d="M4 8.5c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2M12 9.7v4.6m0 0-3.2 6.2m3.2-6.2 3.2 6.2" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          {panel && (
            <div className={`a11y-panel${cookie ? " up" : ""}`} role="dialog" aria-label="Accessibility options">
              <div className="a11y-head"><b>Accessibility</b><button aria-label="Close" onClick={() => setPanel(false)}><CloseIcon /></button></div>
              {toggles.map(([k, label, hint]) => (
                <label key={k} className="a11y-row">
                  <span><b>{label}</b><small>{hint}</small></span>
                  <input type="checkbox" role="switch" checked={a11y[k]} onChange={(e) => setA11y((s) => ({ ...s, [k]: e.target.checked }))} />
                </label>
              ))}
              <button className="a11y-reset" onClick={() => setA11y({ big: false, contrast: false, still: false, links: false })}>Reset all</button>
            </div>
          )}
        </>
      )}

      {modal && (
        <>
          <div className="scrim" onClick={closeModal} />
          <div className="pack-modal" role="dialog" aria-label="Join The Pack" id="the-pack">
            <button className="pack-x" aria-label="Close" onClick={closeModal}><CloseIcon /></button>
            <div className="grain" aria-hidden="true" />
            <span className="ft-pack-badge"><LogoMark /> The Pack</span>
            <h2 className="display">Free shipping. Every order.</h2>
            <p>Make a free HOWL account for free shipping, invites to HOWL shows, early drops and rewards on everything you buy.</p>
            {state === "done" ? (
              <div className="ft-done" role="status"><b>You’re in.</b> Use code <span>PACK15</span> for 15% off at checkout. (Demo: no email is sent.)</div>
            ) : (
              <form className="ft-form" onSubmit={signUp} noValidate>
                <label className="sr" htmlFor="pack-email">Email address</label>
                <input id="pack-email" type="email" autoFocus placeholder="Your email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} aria-invalid={state === "bad"} />
                <button className="btn btn-pink" type="submit">Become a member</button>
              </form>
            )}
            {state === "bad" && <p className="ft-err" role="alert">Enter an email like name@example.com</p>}
          </div>
        </>
      )}
    </>
  );
}
