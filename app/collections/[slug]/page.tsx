import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { categories, productsFor } from "@/lib/products";
import CollectionGrid from "./CollectionGrid";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  return { title: c?.title ?? "Collection" };
}

export default async function Collection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const items = productsFor(slug);

  return (
    <>
      <section className="coll-hero">
        <Image src={cat.banner} alt="" fill priority sizes="100vw" />
        <div className="wrap">
          <h1 className="display h1">{cat.title}</h1>
          <p>{cat.blurb}</p>
        </div>
      </section>
      <div className="wrap">
        <div className="toolbar">
          <nav className="chips" aria-label="Categories">
            {categories.map((c) => (
              <Link key={c.slug} href={`/collections/${c.slug}`} className="chip" aria-current={c.slug === slug ? "page" : undefined}>{c.title}</Link>
            ))}
          </nav>
        </div>
        <CollectionGrid items={items} />
      </div>
      <div style={{ height: 80 }} />
    </>
  );
}
