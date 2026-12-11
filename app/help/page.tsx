import Link from "next/link";

export const metadata = { title: "Help center" };

const sections: { id: string; h: string; qs: [string, React.ReactNode][] }[] = [
  { id: "tracking", h: "Order tracking", qs: [
    ["Where’s my order?", <>Your most recent order, with its delivery timeline, is on the <Link href="/checkout/success">order status page</Link>. A tracking link is emailed when it ships.</>],
    ["Can I change my order?", "Orders can be changed or cancelled for 1 hour after you place them. After that they’re on their way to being packed."],
  ]},
  { id: "shipping", h: "Shipping and returns", qs: [
    ["How much is shipping?", "Standard shipping is free on orders over $75 and $6.99 below that. Express (1–2 business days) is $14.99 and next day is $24.99."],
    ["What’s your return policy?", "Return anything within 60 days of delivery for a full refund. Returns are free and refunds land within 5 business days of us receiving it."],
  ]},
  { id: "warranty", h: "Warranty", qs: [
    ["What does the warranty cover?", "Every HOWL product has a 2-year warranty against defects in materials and workmanship. Accidental damage, loss and theft aren’t covered."],
    ["How do I make a claim?", "Contact us with your order number and a short video of the problem. We’ll send a replacement or a repair label."],
  ]},
  { id: "support", h: "Product support", qs: [
    ["How do I pair my headphones?", "Hold the power button for 5 seconds until the light flashes blue and pink, then pick HOWL from your phone’s Bluetooth list."],
    ["How do I adjust haptic bass?", "Use the slider on the left cup of Rumble Pro and Rumble Evo. Slide down to turn it off entirely."],
    ["How do I reset my earbuds?", "Put both buds in the case, keep the lid open, and hold the case button for 10 seconds until the light flashes three times."],
  ]},
  { id: "contact", h: "Contact us", qs: [
    ["How do I reach a person?", "Chat and email support run 7 days a week, 8am to 8pm ET. This is a demo store, so no messages are received."],
  ]},
  { id: "privacy", h: "Privacy and cookies", qs: [
    ["What do you store?", "This demo keeps your bag and cookie choice in your browser’s local storage. Nothing you type is sent to a server."],
  ]},
  { id: "terms", h: "Terms of use", qs: [
    ["Is this a real store?", "No. HOWL is a fictional brand built as a portfolio project. Products can’t be bought and checkout is simulated."],
  ]},
  { id: "accessibility", h: "Accessibility", qs: [
    ["How is the site built for accessibility?", "Keyboard navigation throughout, visible focus states, labelled controls, sufficient contrast and support for reduced motion."],
  ]},
];

export default function Help() {
  return (
    <>
      <section className="coll-hero help-hero">
        <div className="wrap">
          <h1 className="display h1">Help center</h1>
          <p>Answers on orders, shipping, returns and getting the most out of your gear.</p>
        </div>
      </section>
      <div className="wrap help">
        <nav className="help-nav" aria-label="Help topics">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.h}</a>)}
        </nav>
        <div className="help-body">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="help-sec">
              <h2 className="display h3">{s.h}</h2>
              {s.qs.map(([q, a], i) => (
                <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
