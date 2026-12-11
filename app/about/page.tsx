import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "About HOWL" };

export default function About() {
  return (
    <>
      <section className="hero about-hero">
        <div className="hero-photo"><Image src="/img/skate-silhouette.jpg" alt="" fill priority sizes="100vw" /></div>
        <div className="grain" aria-hidden="true" />
        <div className="wrap hero-inner" style={{ minHeight: "clamp(420px, 60vh, 600px)" }}>
          <h1 className="display h1">Made loud</h1>
          <p className="hero-copy">HOWL started in a skate shop basement with one idea: headphones should make you feel the music, not just hear it.</p>
        </div>
      </section>

      <section className="section" id="mission">
        <div className="wrap about-split">
          <h2 className="display h2 misprint">Sound for everyone</h2>
          <div>
            <p className="lede">For every 10 headphones sold, we fund a set of studio gear for a youth music program. Kids who want to make noise should get to.</p>
            <p className="lede">We test every product with skaters, gamers and DJs before it ships, and we design for repair: cushions, cables and batteries are all replaceable.</p>
          </div>
        </div>
      </section>

      <section className="section about-cards" style={{ paddingTop: 0 }}>
        <div className="wrap about-grid">
          <div id="creators" className="about-card blue">
            <h2 className="display h3">Creators and affiliates</h2>
            <p>Make videos, mixes or streams? Earn commission and get gear early as a HOWL creator.</p>
          </div>
          <div id="pack" className="about-card">
            <h2 className="display h3">The Pack rewards</h2>
            <p>Free shipping on every order, early access to drops, invites to HOWL shows and points on everything you buy.</p>
            <a className="btn" href="#the-pack">Join free</a>
          </div>
          <div id="press" className="about-card pink">
            <h2 className="display h3">Press</h2>
            <p>Product images, logos and launch details for editors and journalists.</p>
          </div>
          <div className="about-card">
            <h2 className="display h3">How this store was made</h2>
            <p>The research, wireframes and design system behind this concept.</p>
            <Link className="btn" href="/process">Read the case study</Link>
          </div>
        </div>
      </section>
    </>
  );
}
