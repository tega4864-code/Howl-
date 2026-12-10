import Link from "next/link";
import Image from "next/image";
import { Product, money, pctOff } from "@/lib/products";

export default function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const off = pctOff(p);
  return (
    <Link href={`/products/${p.slug}`} className="card">
      <div className="card-media">
        {p.badge && <span className="badge">{p.badge}</span>}
        {off > 0 && <span className="badge off">−{off}%</span>}
        <Image src={p.images[0]} alt={p.name} width={800} height={800} sizes="(max-width: 720px) 50vw, 25vw" priority={priority} />
      </div>
      <div className="dots" aria-label={`${p.colors.length} colours`}>
        {p.colors.map((c) => <span key={c.name} style={{ background: c.hex }} title={c.name} />)}
      </div>
      <h3 className="card-name">{p.name}</h3>
      <p className="card-tag">{p.tagline}</p>
      <div className="price">
        <span className={`now${p.compareAt ? " sale" : ""}`}>{money(p.price)}</span>
        {p.compareAt && <s>{money(p.compareAt)}</s>}
      </div>
    </Link>
  );
}
