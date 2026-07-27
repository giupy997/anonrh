import Link from 'next/link';
import BackgroundFX from '../components/BackgroundFX';
import AccessPanel from '../components/AccessPanel';
import Socials from '../components/Socials';

// Small Robinhood feather mark (official glyph via Simple Icons), shown next
// to "Robinhood Chain" mentions. Colored via CSS (--accent lime).
function RobinhoodMark({ size = 12 }: { size?: number }) {
  return (
    <svg
      className="rh-mark"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M2.84 24h.53c.096 0 .192-.048.224-.128C7.591 13.696 11.94 8.656 14.67 5.638c.112-.128.064-.225-.096-.225h-4.88a.55.55 0 0 0-.45.225L5.746 9.972c-.514.642-.642 1.236-.642 2.086v4.43c-1.14 3.194-1.862 5.361-2.392 7.32-.032.125.016.192.129.192M20.447.646c-.754-.802-4.157-.834-5.73-.224a3 3 0 0 0-.786.465 41 41 0 0 0-3.323 3.178c-.112.113-.064.225.097.225h5.409c.497 0 .786.289.786.786v6.1c0 .16.128.208.225.064l3.258-4.254c.53-.69.69-.898.835-1.861.192-1.413.08-3.58-.77-4.479m-6.982 16.18 2.231-3.676a.7.7 0 0 0 .064-.29V6.73c0-.16-.112-.225-.224-.097-3.355 3.74-5.971 7.672-8.395 12.407-.06.12.016.225.16.177l5.009-1.54c.565-.174.882-.402 1.155-.852" />
    </svg>
  );
}

const PRODUCTS = [
  {
    n: '01',
    t: 'EXIT NETWORK',
    icon: '/brand/icons/i7.png',
    d: 'Anonymous WireGuard exits in 10 countries across 4 continents. Pick where you surface.',
    href: '#app',
    cta: 'activate →',
  },
  {
    n: '02',
    t: 'SEARCH',
    icon: '/brand/icons/i3.png',
    d: 'Private metasearch across 70+ sources. No tracking, no ads, no logs.',
    href: '/search',
    cta: 'search →',
  },
  {
    n: '03',
    t: 'BROWSER',
    icon: '/brand/icons/i4.png',
    d: 'Our desktop browser: tracker blocking, anons Search built in, one-click exit switching.',
    href: '/download',
    cta: 'download →',
  },
  {
    n: '04',
    t: 'SWAP',
    icon: '/brand/icons/i5.png',
    d: 'Swap straight from your wallet on Robinhood Chain — no accounts, no middleman.',
    href: '/swap',
    cta: 'swap →',
  },
];

const FEATURES = [
  {
    n: '01',
    t: 'TOKEN-GATED',
    icon: '/brand/icons/i8.png',
    d: 'No accounts, no cards. Hold $anons and the layer verifies your wallet on-chain.',
  },
  {
    n: '02',
    t: 'ZERO LOG',
    icon: '/brand/icons/i6.png',
    d: 'Nothing stored, nothing to leak. Your activity dissolves behind the layer.',
  },
  {
    n: '03',
    t: 'ENCRYPTED EXITS',
    icon: '/brand/icons/i2.png',
    d: 'Modern WireGuard tunnels — fast, lightweight, end-to-end encrypted.',
  },
  {
    n: '04',
    t: 'ON-CHAIN',
    icon: '/brand/icons/i1.png',
    d: 'Eligibility checked directly on Robinhood Chain, on every single access.',
  },
];

const STEPS = [
  { n: '01', t: 'Connect your wallet', d: 'MetaMask, Rainbow or Robinhood Wallet. One click.' },
  { n: '02', t: 'Sign', d: 'A message proving the wallet is yours. Free, zero gas.' },
  { n: '03', t: 'Hold $anons', d: 'As long as you stay above the threshold, the layer is yours.' },
  { n: '04', t: 'Disappear', d: 'Pick an exit country and step behind the layer.' },
];

export default function Home() {
  return (
    <>
      <BackgroundFX />

      <header className="nav">
        <a className="brand" href="#top">
          <img src="/brand/logo.svg" alt="anons" className="brand-logo-img" />
          <span className="brand-name">anons</span>
          <span className="brand-cursor">█</span>
        </a>
        <nav className="nav-links">
          <a href="#features">features</a>
          <a href="#how">how it works</a>
          <Link href="/search">search</Link>
          <Link href="/download">download</Link>
          <Link href="/swap">swap</Link>
          <Socials />
          <a className="nav-cta" href="#app">[ launch<span className="cta-word"> app</span> ]</a>
        </nav>
      </header>

      <main id="top" className="page">
        {/* HERO */}
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              {'// THE PRIVATE LAYER · $anons · '}
              <RobinhoodMark /> ROBINHOOD CHAIN
            </p>
            <h1 className="title">
              The private <span className="under">layer</span>
              <br />
              of Robinhood Chain.
            </h1>
            <p className="lead">
              An anonymous layer wrapped around the chain: exit nodes in 10 countries,
              private search, an anonymous browser and private swaps. No accounts, no
              logs — hold $anons and the layer is yours.
            </p>
            <div className="cta-row">
              <a className="btn primary" href="#app">[ connect wallet ]</a>
              <a className="btn" href="#how">how it works →</a>
            </div>
            <p className="statusline">
              <span className="blink">●</span> layer: 10 countries · 4 continents &nbsp;·&nbsp; logs: 0
            </p>
          </div>

          <div className="hero-globe hero-keyhole" aria-hidden="true">
            <div className="keyhole-img" />
            <div className="keyhole-glow" />
            <div className="keyhole-pulse" />
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="features">
          <p className="section-label">// why anons</p>
          <div className="feature-grid">
            {FEATURES.map((f) => (
              <article key={f.n} className="feature">
                <img src={f.icon} alt="" className="feature-icon" />
                <span className="feature-n">{f.n}</span>
                <h3 className="feature-t">{f.t}</h3>
                <p className="feature-d">{f.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="products">
          <p className="section-label">// the layer</p>
          <h2 className="section-title">One token. A whole layer of privacy.</h2>
          <div className="product-grid">
            {PRODUCTS.map((p) =>
              p.href.startsWith('/') ? (
                <Link key={p.n} className="product" href={p.href}>
                  <img src={p.icon} alt="" className="feature-icon" />
                  <span className="feature-n">{p.n}</span>
                  <h3 className="feature-t">{p.t}</h3>
                  <p className="feature-d">{p.d}</p>
                  <span className="product-cta">{p.cta}</span>
                </Link>
              ) : (
                <a key={p.n} className="product" href={p.href}>
                  <img src={p.icon} alt="" className="feature-icon" />
                  <span className="feature-n">{p.n}</span>
                  <h3 className="feature-t">{p.t}</h3>
                  <p className="feature-d">{p.d}</p>
                  <span className="product-cta">{p.cta}</span>
                </a>
              ),
            )}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="how">
          <p className="section-label">// how it works</p>
          <h2 className="section-title">From wallet to the layer in four steps.</h2>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.n} className="step">
                <span className="step-n">{s.n}</span>
                <div>
                  <h3 className="step-t">{s.t}</h3>
                  <p className="step-d">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* APP / ACCESS */}
        <section id="app" className="access">
          <div className="access-copy">
            <p className="section-label">// enter the layer</p>
            <h2 className="section-title">Connect your wallet and step inside.</h2>
            <p className="lead">
              Eligibility is verified on-chain. If you hold $anons, you immediately get
              your WireGuard configuration — pick a country, import, disappear.
            </p>
            <ul className="access-notes">
              <li>→ signing costs no gas and creates no transaction</li>
              <li>→ if you sell the token, access is revoked automatically</li>
            </ul>
          </div>
          <AccessPanel />
        </section>
      </main>

      <footer className="footer">
        <div className="footer-rule">
          {'// ──────────────────────────────────────────────────────────────'}
        </div>
        <div className="footer-row">
          <span className="brand">
            <img src="/brand/logo.svg" alt="" className="brand-logo-img" width={22} height={22} />
            <span className="brand-name">anons</span>
          </span>
          <Socials />
          <span className="footer-meta">
            built on <RobinhoodMark size={11} /> Robinhood Chain · © 2026
          </span>
        </div>
      </footer>
    </>
  );
}
