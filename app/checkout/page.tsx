import Link from "next/link";

export const metadata = { title: "Checkout" };

export default function Checkout() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 720 }}>
        <h1 className="display h2 misprint">This is a concept store</h1>
        <p className="lede" style={{ marginTop: 20 }}>
          HOWL was designed and built as a portfolio piece, so checkout, accounts and order tracking stop here. Everything up to this point
          (browsing, product pages, colour selection, the bag) works the way a real store would.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
          <Link href="/process" className="btn">See how it was made</Link>
          <Link href="/collections/all" className="btn btn-ghost">Keep browsing</Link>
        </div>
      </div>
    </section>
  );
}
