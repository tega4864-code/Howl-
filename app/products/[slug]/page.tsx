import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import BuyBox from "@/components/BuyBox";
import ProductCard from "@/components/ProductCard";
import { categories, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p?.name, description: p?.tagline };
}

const tones = ["blue", "", "pink"];

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.slug === p.category)!;
  const related = products.filter((x) => x.slug !== p.slug && x.category === p.category).concat(products.filter((x) => x.category !== p.category)).slice(0, 4);
  const featureImgs = [p.lifestyle, ...p.images.slice(1), p.images[0]];

  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>/<Link href={`/collections/${cat.slug}`}>{cat.title}</Link>/<span>{p.name}</span>
        </nav>
        <BuyBox p={p} />
      </div>

      <section>
        {p.features.map((f, i) => (
          <div key={f.title} className={`feature-row ${tones[i % 3]}`}>
            <div className="ph"><Image src={featureImgs[i % featureImgs.length]} alt="" fill sizes="(max-width: 720px) 100vw, 50vw" /></div>
            <div className="txt">
              <h2 className="display h2">{f.title}</h2>
              <p>{f.body}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="wrap specs">
          <div>
            <h2 className="display h2 misprint" style={{ marginBottom: 24 }}>Specs</h2>
            <table className="spec-table"><tbody>{p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
          </div>
          <div>
            <h2 className="display h2 misprint" style={{ marginBottom: 24 }}>In the box</h2>
            <ul className="inbox">{p.inBox.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head"><h2 className="display h2 misprint">Reviews</h2></div>
          <div className="empty-reviews"><strong>No reviews yet</strong>Bought {p.name}? Reviews from verified buyers will show up here.</div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head"><h2 className="display h2 misprint">Pairs well with</h2><Link href="/collections/all">Shop all</Link></div>
          <div className="rail">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
        </div>
      </section>
    </>
  );
}
