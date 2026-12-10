import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h4>Get drops before everyone else</h4>
            <p style={{ color: "var(--mute)", margin: 0, maxWidth: "40ch" }}>New colourways, restocks and sale alerts. One email a week, tops.</p>
            <form className="signup" action="/#the-pack">
              <label className="sr" htmlFor="email">Email address</label>
              <input id="email" type="email" placeholder="you@email.com" />
              <button className="btn" type="submit">Sign up</button>
            </form>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link href="/collections/headphones">Headphones</Link></li>
              <li><Link href="/collections/earbuds">Earbuds</Link></li>
              <li><Link href="/collections/gaming">Gaming</Link></li>
              <li><Link href="/collections/speakers">Speakers</Link></li>
              <li><Link href="/collections/sale">Sale</Link></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><Link href="/checkout">Order tracking</Link></li>
              <li><Link href="/checkout">Shipping and returns</Link></li>
              <li><Link href="/checkout">Warranty</Link></li>
              <li><Link href="/checkout">Contact us</Link></li>
            </ul>
          </div>
          <div>
            <h4>HOWL</h4>
            <ul>
              <li><Link href="/#the-pack">The Pack rewards</Link></li>
              <li><Link href="/process">How this store was made</Link></li>
              <li><a href="https://unsplash.com" target="_blank" rel="noreferrer">Photography: Unsplash</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-word" aria-hidden="true">HOWL</div>
        <div className="legal">
          <span>HOWL is a fictional brand, designed and built as a portfolio project. No real orders are taken.</span>
          <div><span>Privacy</span><span>Terms</span><span>Accessibility</span></div>
        </div>
      </div>
    </footer>
  );
}
