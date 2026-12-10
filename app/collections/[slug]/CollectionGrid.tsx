"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/products";

const sorts = {
  featured: (a: Product, b: Product) => 0 * (a.price - b.price),
  low: (a: Product, b: Product) => a.price - b.price,
  high: (a: Product, b: Product) => b.price - a.price,
};

export default function CollectionGrid({ items }: { items: Product[] }) {
  const [sort, setSort] = useState<keyof typeof sorts>("featured");
  const [saleOnly, setSaleOnly] = useState(false);
  const list = useMemo(() => [...items].filter((p) => !saleOnly || p.compareAt).sort(sorts[sort]), [items, sort, saleOnly]);

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <b>{list.length} products</b>
          <button className="chip" aria-pressed={saleOnly} onClick={() => setSaleOnly((v) => !v)}>On sale</button>
        </div>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14 }}>
          Sort by
          <select className="select" value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      {list.length ? (
        <div className="grid">{list.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 4} />)}</div>
      ) : (
        <div className="empty-reviews"><strong>Nothing on sale in this range right now</strong>Turn off “On sale” to see everything.</div>
      )}
    </>
  );
}
