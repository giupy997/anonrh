import Link from 'next/link';
import type { Metadata } from 'next';
import BackgroundFX from '../../components/BackgroundFX';
import SwapWidget from '../../components/SwapWidget';
import Socials from '../../components/Socials';
import { SWAP_LIVE } from '../../lib/swap';

export const metadata: Metadata = {
  title: 'anons Swap — Robinhood Chain',
  description: 'Private swaps on Robinhood Chain — live with the $anons token.',
};

export default function SwapPage() {
  return (
    <>
      <BackgroundFX bg="bg2" />

      <header className="nav">
        <Link className="brand" href="/">
          <img src="/brand/logo.svg" alt="anons" className="brand-logo-img" />
          <span className="brand-name">anons</span>
          <span className="brand-cursor">█</span>
        </Link>
        <nav className="nav-links">
          <Link href="/">home</Link>
          <Link href="/#app">vpn</Link>
          <Link href="/search">search</Link>
          <Link href="/download">download</Link>
          <Socials />
          <span className="nav-cta nav-current">swap</span>
        </nav>
      </header>

      <main className="page swap-page">
        {SWAP_LIVE ? (
          <SwapWidget />
        ) : (
          <div className="swapw">
            <div className="swapw-head">
              <h1 className="swapw-title">
                anons <span className="under">swap</span>
              </h1>
            </div>
            <div className="swapw-card swap-soon">
              <img src="/brand/icons/i5.png" alt="" className="feature-icon" />
              <h2 className="feature-t">goes live with $anons</h2>
              <p className="feature-d">
                Private swaps straight from your wallet — ETH, WETH and $anons via Uniswap v3 on
                Robinhood Chain. The pair unlocks right after the token launch.
              </p>
              <p className="swapw-foot">no accounts · no kyc · no middleman</p>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
