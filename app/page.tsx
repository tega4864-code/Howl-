import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { ReturnIcon, ShieldIcon, TruckIcon } from "@/components/Icons";

const hot = ["rumble-pro", "pulse-360-anc", "plyr-9", "block-xl", "drift-anc"].map((s) => products.find((p) => p.slug === s)!);

const cats = [
  { title: "Headphones", href: "/collections/headphones", img: "/img/life-subway.jpg" },
  { title: "Earbuds", href: "/collections/earbuds", img: "/img/life-cap.jpg" },
  { title: "Gaming", href: "/collections/gaming", img: "/img/game-hoodie.jpg" },
  { title: "Speakers", href: "/collections/speakers", img: "/img/skate-board.jpg" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo"><Image src="/img/life-street.jpg" alt="" fill priority sizes="100vw" /></div>
        <div className="wrap hero-inner">
          <h1 className="display h1">Feel the low end</h1>
          <p>Rumble Pro puts haptic drivers behind the cushions, so bass hits like it does at the show. Now $80 off for the holidays.</p>
          <div className="hero-ctas">
            <Link href="/products/rumble-pro" className="btn btn-light">Shop Rumble Pro</Link>
            <Link href="/collections/sale" className="btn btn-ghost" style={{ color: "#fff", borderColor: "#fff" }}>See all deals</Link>
          </div>
        </div>
      </section>
      <div className="perks">
        <span><TruckIcon />Free shipping over $75</span>
        <span><ShieldIcon />2-year warranty</span>
        <span><ReturnIcon />60-day returns</span>
      </div>

      <section className="section">
        <div className="wrap promo-pair">
          <Link href="/products/pulse-360-anc" className="promo">
            <Image src="/img/pulse-2.jpg" alt="" fill sizes="(max-width: 720px) 100vw, 50vw" />
            <h2 className="display">Pulse 360 for $89</h2>
            <p>Noise-cancelling earbuds with spatial audio, 30% off.</p>
            <span className="btn btn-light" style={{ alignSelf: "flex-start" }}>Shop earbuds</span>
          </Link>
          <Link href="/collections/gaming" className="promo">
            <Image src="/img/plyr-desk.jpg" alt="" fill sizes="(max-width: 720px) 100vw, 50vw" />
            <h2 className="display">New: PLYR 9</h2>
            <p>Our first wireless gaming headset. Hear footsteps before they hear you.</p>
            <span className="btn btn-light" style={{ alignSelf: "flex-start" }}>Shop gaming</span>
          </Link>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2 className="display h2 misprint">What’s hot</h2>
            <Link href="/collections/all">Shop all gear</Link>
          </div>
          <div className="rail">{hot.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 2} />)}</div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head"><h2 className="display h2 misprint">Shop by gear</h2></div>
          <div className="cats">
            {cats.map((c) => (
              <Link key={c.title} href={c.href} className="cat">
                <Image src={c.img} alt="" fill sizes="(max-width: 1000px) 50vw, 25vw" />
                <span className="display">{c.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-grid">
          <div className="band-copy">
            <h2 className="display h2">HOWL × Concrete Wave</h2>
            <p>A limited run of Block Mini speakers built with skaters from the Concrete Wave crew: a tougher shell, a board-strap mount and a pink grille you can see from the bowl.</p>
            <div><Link href="/products/block-mini" className="btn">Shop the collab</Link></div>
          </div>
          <div className="band-photo"><Image src="/img/skate-sunset.jpg" alt="Skater in the air above a bowl at sunset" fill sizes="(max-width: 720px) 100vw, 50vw" /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2 className="display h2 misprint">From the crew</h2></div>
          <div className="stories">
            <Link href="/process" className="story">
              <div className="ph"><Image src="/img/life-dance.jpg" alt="Person dancing at home with headphones on" width={1200} height={750} sizes="(max-width: 720px) 100vw, 50vw" /></div>
              <h3 className="display h3">How we tune for bass</h3>
              <p>Inside the listening room where every Rumble gets its haptic curve, and why we test with drum and bass first.</p>
            </Link>
            <Link href="/process" className="story">
              <div className="ph"><Image src="/img/skate-silhouette.jpg" alt="Skater silhouetted against the evening sky" width={1200} height={750} sizes="(max-width: 720px) 100vw, 50vw" /></div>
              <h3 className="display h3">Meet the team riders</h3>
              <p>Six skaters, three cities, one rule: the music never stops. See what’s on their playlists this month.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="pack" id="the-pack">
        <div className="pack-inner">
          <div>
            <h2 className="display h2" style={{ color: "#fff", textShadow: ".045em .035em 0 var(--pink)" }}>Join The Pack</h2>
            <p>A free HOWL account gets you more than order tracking.</p>
            <ul><li>Free shipping on every order</li><li>Early access to drops</li><li>Points on every purchase</li></ul>
          </div>
          <Link href="/#the-pack" className="btn btn-light">Create free account</Link>
        </div>
      </section>
    </>
  );
}
