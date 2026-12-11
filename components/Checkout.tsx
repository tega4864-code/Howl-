"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { getProduct, money } from "@/lib/products";
import { addBusinessDays, fmtDay, priceBag, promoCodes, shippingOptions, ShipId, hasKit } from "@/lib/pricing";

type Contact = { email: string; first: string; last: string; address: string; apt: string; city: string; region: string; zip: string; country: string; phone: string };
type Pay = { name: string; number: string; exp: string; cvc: string };

const emptyContact: Contact = { email: "", first: "", last: "", address: "", apt: "", city: "", region: "", zip: "", country: "United States", phone: "" };
const demoContact: Contact = { email: "ada@example.com", first: "Ada", last: "Okafor", address: "214 Wythe Ave", apt: "Apt 3", city: "Brooklyn", region: "NY", zip: "11249", country: "United States", phone: "(555) 010-2244" };
const demoPay: Pay = { name: "Ada Okafor", number: "4242 4242 4242 4242", exp: "12 / 28", cvc: "123" };

const suggestionsFor = (q: string) => [
  { address: `${q} St`, city: "Brooklyn", region: "NY", zip: "11211" },
  { address: `${q} Ave`, city: "Austin", region: "TX", zip: "78702" },
  { address: `${q} Blvd`, city: "Los Angeles", region: "CA", zip: "90026" },
];

const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const digits = (s: string) => s.replace(/\D/g, "");
const brandOf = (n: string) => (/^4/.test(n) ? "Visa" : /^(5[1-5]|2[2-7])/.test(n) ? "Mastercard" : /^3[47]/.test(n) ? "Amex" : n ? "Card" : "");

function validateContact(c: Contact) {
  const e: Partial<Record<keyof Contact, string>> = {};
  if (!emailOk(c.email)) e.email = "Enter an email like name@example.com";
  if (!c.first.trim()) e.first = "Enter your first name";
  if (!c.last.trim()) e.last = "Enter your last name";
  if (!c.address.trim()) e.address = "Enter a street address";
  if (!c.city.trim()) e.city = "Enter a city";
  if (!c.zip.trim()) e.zip = "Enter a ZIP or postcode";
  return e;
}
function validatePay(p: Pay) {
  const e: Partial<Record<keyof Pay, string>> = {};
  if (!p.name.trim()) e.name = "Enter the name on the card";
  if (digits(p.number).length < 15) e.number = "Card number looks too short";
  if (!/^\d{2} \/ \d{2}$/.test(p.exp)) e.exp = "Use MM / YY";
  if (digits(p.cvc).length < 3) e.cvc = "3 or 4 digits";
  return e;
}

function Field({ label, error, children, half }: { label: string; error?: string; children: React.ReactNode; half?: boolean }) {
  return (
    <label className={`fld${error ? " bad" : ""}${half ? " half" : ""}`}>
      <span>{label}</span>
      {children}
      {error && <em role="alert">{error}</em>}
    </label>
  );
}

export default function Checkout() {
  const { lines, ready, clear, add } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [c, setC] = useState<Contact>(emptyContact);
  const [cErr, setCErr] = useState<ReturnType<typeof validateContact>>({});
  const [ship, setShip] = useState<ShipId>("standard");
  const [pay, setPay] = useState<Pay>({ name: "", number: "", exp: "", cvc: "" });
  const [pErr, setPErr] = useState<ReturnType<typeof validatePay>>({});
  const [codeInput, setCodeInput] = useState("");
  const [code, setCode] = useState<string | undefined>();
  const [codeMsg, setCodeMsg] = useState<string | null>(null);
  const [sugs, setSugs] = useState(false);
  const [placing, setPlacing] = useState<string | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const start = useRef(Date.now());
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - start.current) / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const totals = useMemo(() => priceBag(lines, ship, code), [lines, ship, code]);
  const kit = hasKit(lines);
  const today = useMemo(() => new Date(), []);
  const clock = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, "0")}`;

  const set = (k: keyof Contact) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setC((s) => ({ ...s, [k]: e.target.value }));
    if (cErr[k]) setCErr((er) => ({ ...er, [k]: undefined }));
  };

  const submitContact = (e?: React.FormEvent) => {
    e?.preventDefault();
    const er = validateContact(c);
    setCErr(er);
    if (Object.keys(er).length === 0) setStep(2);
  };

  const applyCode = () => {
    const k = codeInput.trim().toUpperCase();
    if (!k) return;
    if (kit) { setCodeMsg("Your kit discount is already better than any code."); return; }
    if (promoCodes[k]) { setCode(k); setCodeMsg(null); }
    else setCodeMsg(`“${k}” isn’t a valid code. Try HOWL10.`);
  };

  const place = (p: Pay, contact: Contact, via: "card" | "pass") => {
    const pe = validatePay(p);
    setPErr(pe);
    if (Object.keys(pe).length) return;
    setPlacing("Checking your details");
    setTimeout(() => setPlacing("Authorising payment"), 550);
    setTimeout(() => setPlacing("Confirming your order"), 1100);
    setTimeout(() => {
      const opt = shippingOptions.find((o) => o.id === ship)!;
      const order = {
        id: "HWL-" + Math.floor(10000 + Math.random() * 89999),
        placedAt: new Date().toISOString(),
        seconds: Math.max(1, Math.round((Date.now() - start.current) / 1000)),
        via,
        lines,
        totals,
        contact,
        ship: { name: opt.name, eta: fmtDay(addBusinessDays(new Date(), opt.days)) },
        card: { brand: brandOf(digits(p.number)), last4: digits(p.number).slice(-4) },
      };
      try { sessionStorage.setItem("howl-last-order", JSON.stringify(order)); } catch {}
      clear();
      router.push("/checkout/success");
    }, 1600);
  };

  const expressPay = () => {
    setC(demoContact);
    setPay(demoPay);
    setStep(3);
    place(demoPay, demoContact, "pass");
  };

  if (!ready) return <div className="ck-loading">Loading your bag…</div>;

  if (lines.length === 0 && !placing) {
    return (
      <div className="wrap ck-empty">
        <h1 className="display h2 misprint">Your bag is empty</h1>
        <p className="lede">Add something to try the checkout, or load a sample bag to see the whole flow in about 30 seconds.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="btn btn-lg" onClick={() => { add("rumble-pro", "Blackout", 1, false); add("pulse-360-anc", "Flare Pink", 1, false); }}>Load a sample bag</button>
          <Link href="/collections/all" className="btn btn-ghost btn-lg">Browse the store</Link>
        </div>
      </div>
    );
  }

  const opt = shippingOptions.find((o) => o.id === ship)!;

  const summary = (
    <aside className="ck-summary">
      <div className="ck-lines">
        {lines.map((l) => {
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
      <div className="ck-code">
        <label className="sr" htmlFor="code">Discount code</label>
        <input id="code" placeholder="Discount code" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), applyCode())} />
        <button className="btn btn-ghost" onClick={applyCode} type="button">Apply</button>
      </div>
      {codeMsg && <p className="ck-codemsg">{codeMsg}</p>}
      {!code && !kit && !codeMsg && <p className="ck-hint">Try <button type="button" onClick={() => { setCodeInput("HOWL10"); setCode("HOWL10"); }}>HOWL10</button> for 10% off.</p>}
      <dl className="ck-totals">
        <div><dt>Subtotal</dt><dd>{money(totals.subtotal)}</dd></div>
        {totals.kit > 0 && <div className="disc"><dt>Kit discount (15%)</dt><dd>−{money(totals.kit)}</dd></div>}
        {totals.promo > 0 && <div className="disc"><dt>{promoCodes[code!].label} <button type="button" onClick={() => { setCode(undefined); setCodeInput(""); }}>Remove</button></dt><dd>−{money(totals.promo)}</dd></div>}
        <div><dt>Shipping ({opt.name})</dt><dd>{totals.shipping === 0 ? "Free" : money(totals.shipping)}</dd></div>
        <div><dt>Estimated tax</dt><dd>{money(totals.tax)}</dd></div>
        <div className="grand"><dt>Total</dt><dd><small>USD</small> {money(totals.total)}</dd></div>
      </dl>
      <ul className="ck-assure">
        <li>Free returns within 60 days</li>
        <li>2-year warranty on everything</li>
      </ul>
    </aside>
  );

  return (
    <div className="ck">
      <div className="ck-bar">
        <div className="wrap ck-bar-row">
          <ol className="ck-crumbs" aria-label="Checkout progress">
            <li className="done"><Link href="/collections/all">Bag</Link></li>
            <li className={step === 1 ? "cur" : "done"}>Details</li>
            <li className={step === 2 ? "cur" : step > 2 ? "done" : ""}>Delivery</li>
            <li className={step === 3 ? "cur" : ""}>Payment</li>
          </ol>
          <span className="ck-timer" aria-live="off" title="Time since you opened checkout"><span className="live-dot" />Checkout time {clock}</span>
        </div>
      </div>

      <button className="ck-summary-toggle" onClick={() => setSummaryOpen((v) => !v)} aria-expanded={summaryOpen}>
        <span>{summaryOpen ? "Hide" : "Show"} order summary</span><b>{money(totals.total)}</b>
      </button>
      {summaryOpen && <div className="ck-summary-mobile">{summary}</div>}

      <div className="wrap ck-grid">
        <div className="ck-main">
          <section className="ck-express">
            <p>Express checkout</p>
            <button className="pass-btn" onClick={expressPay} disabled={!!placing}>
              <span className="pass-mark" aria-hidden="true">H</span> Pay with HOWL Pass
            </button>
            <small>One tap with saved address and card. Demo account, no real payment.</small>
          </section>
          <div className="ck-or"><span>or check out below</span></div>

          {/* Step 1 */}
          <section className={`ck-step${step === 1 ? " open" : " closed"}`}>
            <header>
              <span className="ck-num">{step > 1 ? "✓" : "1"}</span>
              <h2>Contact and delivery address</h2>
              {step > 1 && <button className="ck-edit" onClick={() => setStep(1)}>Edit</button>}
            </header>
            {step > 1 ? (
              <p className="ck-recap">{c.email}<br />{c.first} {c.last}, {c.address}{c.apt && `, ${c.apt}`}, {c.city} {c.region} {c.zip}</p>
            ) : (
              <form onSubmit={submitContact} noValidate>
                <button type="button" className="ck-autofill" onClick={() => { setC(demoContact); setCErr({}); }}>Fill with demo details</button>
                <div className="flds">
                  <Field label="Email" error={cErr.email}><input type="email" autoComplete="email" value={c.email} onChange={set("email")} onBlur={() => c.email && !emailOk(c.email) && setCErr((e) => ({ ...e, email: "Enter an email like name@example.com" }))} /></Field>
                  <Field label="First name" error={cErr.first} half><input autoComplete="given-name" value={c.first} onChange={set("first")} /></Field>
                  <Field label="Last name" error={cErr.last} half><input autoComplete="family-name" value={c.last} onChange={set("last")} /></Field>
                  <Field label="Country">
                    <select value={c.country} onChange={set("country")}>
                      {["United States", "Canada", "United Kingdom", "Nigeria", "Germany", "Australia"].map((x) => <option key={x}>{x}</option>)}
                    </select>
                  </Field>
                  <div className="fld-wrap">
                    <Field label="Street address" error={cErr.address}>
                      <input autoComplete="off" value={c.address} onChange={(e) => { set("address")(e); setSugs(e.target.value.trim().length >= 3); }} onBlur={() => setTimeout(() => setSugs(false), 150)} placeholder="Start typing, e.g. 18 Bedford" />
                    </Field>
                    {sugs && (
                      <ul className="sugs" role="listbox">
                        {suggestionsFor(c.address.trim()).map((s) => (
                          <li key={s.city}><button type="button" onMouseDown={(e) => { e.preventDefault(); setC((x) => ({ ...x, address: s.address, city: s.city, region: s.region, zip: s.zip })); setCErr((er) => ({ ...er, address: undefined, city: undefined, zip: undefined })); setSugs(false); }}>
                            <b>{s.address}</b> {s.city}, {s.region} {s.zip}
                          </button></li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <Field label="Apartment, suite (optional)"><input value={c.apt} onChange={set("apt")} /></Field>
                  <Field label="City" error={cErr.city} half><input autoComplete="address-level2" value={c.city} onChange={set("city")} /></Field>
                  <Field label="State" half><input autoComplete="address-level1" value={c.region} onChange={set("region")} /></Field>
                  <Field label="ZIP code" error={cErr.zip} half><input autoComplete="postal-code" inputMode="numeric" value={c.zip} onChange={set("zip")} /></Field>
                  <Field label="Phone (optional)" half><input type="tel" autoComplete="tel" value={c.phone} onChange={set("phone")} /></Field>
                </div>
                <button className="btn btn-lg btn-block" type="submit">Continue to delivery</button>
              </form>
            )}
          </section>

          {/* Step 2 */}
          <section className={`ck-step${step === 2 ? " open" : " closed"}`}>
            <header>
              <span className="ck-num">{step > 2 ? "✓" : "2"}</span>
              <h2>Delivery</h2>
              {step > 2 && <button className="ck-edit" onClick={() => setStep(2)}>Edit</button>}
            </header>
            {step > 2 && <p className="ck-recap">{opt.name}, arrives {fmtDay(addBusinessDays(today, opt.days))}</p>}
            {step === 2 && (
              <form onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
                <div className="ship-opts" role="radiogroup" aria-label="Delivery speed">
                  {shippingOptions.map((o) => {
                    const free = o.id === "standard" && totals.subtotal - totals.kit - totals.promo >= 75;
                    return (
                      <label key={o.id} className={`ship-opt${ship === o.id ? " on" : ""}`}>
                        <input type="radio" name="ship" checked={ship === o.id} onChange={() => setShip(o.id)} />
                        <span className="so-main"><b>{o.name}</b><small>{o.detail}. Arrives {fmtDay(addBusinessDays(today, o.days))}</small></span>
                        <span className="so-price">{free ? "Free" : money(o.price)}</span>
                      </label>
                    );
                  })}
                </div>
                <button className="btn btn-lg btn-block" type="submit">Continue to payment</button>
              </form>
            )}
          </section>

          {/* Step 3 */}
          <section className={`ck-step${step === 3 ? " open" : " closed"}`}>
            <header><span className="ck-num">3</span><h2>Payment</h2></header>
            {step === 3 && (
              <form onSubmit={(e) => { e.preventDefault(); place(pay, c, "card"); }} noValidate>
                <div className="demo-note">Demo store: no payment is taken and nothing you type is sent anywhere. Use the test card below.</div>
                <button type="button" className="ck-autofill" onClick={() => { setPay(demoPay); setPErr({}); }}>Use test card 4242</button>
                <div className="flds">
                  <Field label="Card number" error={pErr.number}>
                    <div className="card-in">
                      <input inputMode="numeric" autoComplete="off" placeholder="1234 1234 1234 1234" value={pay.number}
                        onChange={(e) => setPay((p) => ({ ...p, number: digits(e.target.value).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ") }))} />
                      <span className="brand">{brandOf(digits(pay.number))}</span>
                    </div>
                  </Field>
                  <Field label="Expiry" error={pErr.exp} half>
                    <input inputMode="numeric" autoComplete="off" placeholder="MM / YY" value={pay.exp}
                      onChange={(e) => { const d = digits(e.target.value).slice(0, 4); setPay((p) => ({ ...p, exp: d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d })); }} />
                  </Field>
                  <Field label="Security code" error={pErr.cvc} half>
                    <input inputMode="numeric" autoComplete="off" placeholder="CVC" value={pay.cvc} onChange={(e) => setPay((p) => ({ ...p, cvc: digits(e.target.value).slice(0, 4) }))} />
                  </Field>
                  <Field label="Name on card" error={pErr.name}><input autoComplete="off" value={pay.name} onChange={(e) => setPay((p) => ({ ...p, name: e.target.value }))} /></Field>
                </div>
                <label className="check"><input type="checkbox" defaultChecked /> Billing address same as delivery</label>
                <button className="btn btn-lg btn-block btn-pay" type="submit" disabled={!!placing}>Pay {money(totals.total)}</button>
                <p className="ck-fine">By placing your order you agree to HOWL’s demo terms. This is a portfolio project.</p>
              </form>
            )}
          </section>
        </div>
        <div className="ck-side">{summary}</div>
      </div>

      {placing && (
        <div className="placing" role="status" aria-live="polite">
          <div className="placing-box">
            <span className="spinner" aria-hidden="true" />
            <p className="display">{placing}</p>
          </div>
        </div>
      )}
    </div>
  );
}
