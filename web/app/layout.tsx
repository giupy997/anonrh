import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'anons — the private layer of Robinhood Chain',
  description:
    'An anonymous exit network in 10 countries, private search, an anonymous browser and private swaps — gated by $anons on Robinhood Chain. Hold the token, own the layer.',
};

export const viewport: Viewport = {
  themeColor: '#06070a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="site-bg" aria-hidden="true" />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
