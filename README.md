# CryptoPulse — Live Crypto Market Tracker

CryptoPulse adalah web dashboard harga crypto modern yang terinspirasi dari CoinGecko, dibuat lebih ringan, responsif, dan siap deploy ke Vercel.

## Deskripsi

CryptoPulse membantu pengguna memantau market cryptocurrency secara cepat dari satu halaman: harga live, perubahan 24 jam, market cap, volume, sparkline 7 hari, filter currency, search coin, dan watchlist lokal. UI dibuat clean seperti produk fintech modern, cocok untuk portfolio, demo project, landing crypto tools, atau base awal aplikasi market tracker yang lebih besar.

## Fitur Utama

- Live crypto prices dari CoinGecko public API
- Search coin berdasarkan nama atau symbol
- Filter currency: USD, IDR, EUR
- Sort by market cap, volume, dan nama
- Watchlist tersimpan di browser `localStorage`
- Sparkline chart 7 hari dengan Recharts
- Market stats: total market cap, volume 24h, coins loaded
- Responsive layout untuk desktop dan mobile
- Fallback sample data jika API terkena rate limit
- Siap deploy ke Vercel

## Tech Stack

- Next.js App Router
- React
- Recharts
- Lucide React Icons
- CoinGecko Public API
- CSS custom responsive styling

## Struktur Project

```txt
crypto-gecko-mod/
├─ app/
│  ├─ globals.css
│  ├─ layout.jsx
│  └─ page.jsx
├─ public/
├─ package.json
├─ next.config.js
└─ tailwind.config.js
```

## Jalankan Lokal

```bash
npm install
npm run dev
```

Buka:

```txt
http://localhost:3000
```

## Build Production

```bash
npm run build
npm run start
```

## Deploy ke Vercel

1. Push project ini ke GitHub.
2. Buka Vercel > Add New Project.
3. Import repository `crypto-gecko-mod`.
4. Framework otomatis terbaca sebagai Next.js.
5. Build command: `npm run build`.
6. Output directory: default Next.js, tidak perlu diubah.
7. Klik Deploy.

## Catatan API

Project ini memakai endpoint public:

```txt
https://api.coingecko.com/api/v3/coins/markets
```

Untuk production serius, disarankan memakai API key CoinGecko atau server-side proxy supaya lebih aman dari rate limit.

## License

MIT
