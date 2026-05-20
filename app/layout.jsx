export const metadata = {
  title: 'CryptoPulse — Live Crypto Market Tracker',
  description: 'Dashboard harga crypto real-time seperti CoinGecko: market cap, volume, watchlist, sparkline 7 hari, dan filter currency. Siap deploy ke Vercel.',
  openGraph: {
    title: 'CryptoPulse — Live Crypto Market Tracker',
    description: 'Modern crypto price tracker inspired by CoinGecko, built with Next.js and CoinGecko public API.',
    type: 'website'
  }
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
