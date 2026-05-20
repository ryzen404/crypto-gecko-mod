'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Search, RefreshCw, TrendingUp, TrendingDown, Star, Zap, BarChart3, Globe2 } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts';

const API_URL = 'https://api.coingecko.com/api/v3/coins/markets';

const FALLBACK = [
  { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png', current_price: 105000, market_cap: 2090000000000, total_volume: 42000000000, price_change_percentage_24h: 2.4, market_cap_rank: 1, sparkline_in_7d: { price: [98000, 100000, 99500, 101200, 103000, 102100, 105000] } },
  { id: 'ethereum', symbol: 'eth', name: 'Ethereum', image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png', current_price: 3600, market_cap: 433000000000, total_volume: 18000000000, price_change_percentage_24h: -1.1, market_cap_rank: 2, sparkline_in_7d: { price: [3450, 3520, 3490, 3580, 3620, 3550, 3600] } },
  { id: 'solana', symbol: 'sol', name: 'Solana', image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png', current_price: 175, market_cap: 83000000000, total_volume: 5000000000, price_change_percentage_24h: 4.8, market_cap_rank: 5, sparkline_in_7d: { price: [155, 160, 158, 166, 170, 168, 175] } }
];

function formatMoney(value) {
  if (value == null) return '-';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: value > 10 ? 0 : 4 }).format(value);
}

function formatCompact(value) {
  if (value == null) return '-';
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 }).format(value);
}

function miniChartData(prices = []) {
  return prices.map((price, i) => ({ i, price }));
}

export default function Home() {
  const [coins, setCoins] = useState([]);
  const [query, setQuery] = useState('');
  const [currency, setCurrency] = useState('usd');
  const [sort, setSort] = useState('market_cap_desc');
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatedAt, setUpdatedAt] = useState('');

  async function loadCoins() {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        vs_currency: currency,
        order: sort,
        per_page: '50',
        page: '1',
        sparkline: 'true',
        price_change_percentage: '24h,7d'
      });
      const res = await fetch(`${API_URL}?${params}`);
      if (!res.ok) throw new Error('API limit atau koneksi bermasalah');
      const data = await res.json();
      setCoins(data);
      setUpdatedAt(new Date().toLocaleString('id-ID'));
    } catch (err) {
      setCoins(FALLBACK);
      setError('Data live gagal dimuat, sementara memakai contoh data. Coba refresh lagi nanti.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadCoins(); }, [currency, sort]);
  useEffect(() => {
    const saved = localStorage.getItem('watchlist');
    if (saved) { try { setWatchlist(JSON.parse(saved)); } catch(e) {} }
  }, []);
  useEffect(() => { localStorage.setItem('watchlist', JSON.stringify(watchlist)); }, [watchlist]);

  const filtered = useMemo(() => coins.filter(c => `${c.name} ${c.symbol}`.toLowerCase().includes(query.toLowerCase())), [coins, query]);
  const topGainer = useMemo(() => [...coins].sort((a,b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0))[0], [coins]);
  const totalCap = coins.reduce((sum, c) => sum + (c.market_cap || 0), 0);
  const volume = coins.reduce((sum, c) => sum + (c.total_volume || 0), 0);

  function toggleWatch(id) {
    setWatchlist(list => list.includes(id) ? list.filter(x => x !== id) : [...list, id]);
  }

  return (
    <main>
      <nav className="nav">
        <div className="brand"><div className="logo"><Zap size={20}/></div><span>CryptoPulse</span></div>
        <div className="nav-links"><a>Market</a><a>Watchlist</a><a>Trending</a><a>Portfolio</a></div>
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow"><Globe2 size={16}/> Harga crypto real-time</p>
          <h1>Amati market crypto seperti CoinGecko, tapi lebih ringan dan modern.</h1>
          <p className="sub">Dashboard siap upload ke Vercel, ada search, filter currency, watchlist lokal, market stats, dan sparkline 7 hari.</p>
          <div className="actions">
            <button onClick={loadCoins}><RefreshCw size={17}/> Refresh</button>
            <span>Update: {updatedAt || '-'}</span>
          </div>
        </div>
        <div className="hero-card">
          <p>Top Gainer 24h</p>
          <h2>{topGainer?.name || '-'}</h2>
          <strong className={(topGainer?.price_change_percentage_24h || 0) >= 0 ? 'green' : 'red'}>{(topGainer?.price_change_percentage_24h || 0).toFixed(2)}%</strong>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={miniChartData(topGainer?.sparkline_in_7d?.price)}>
              <Area type="monotone" dataKey="price" strokeWidth={2} fillOpacity={0.15} />
              <Tooltip formatter={(v) => formatMoney(v)} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="stats">
        <div><span>Total Market Cap</span><b>{formatCompact(totalCap)}</b></div>
        <div><span>Volume 24h</span><b>{formatCompact(volume)}</b></div>
        <div><span>Coins Loaded</span><b>{coins.length}</b></div>
        <div><span>Watchlist</span><b>{watchlist.length}</b></div>
      </section>

      <section className="panel">
        <div className="toolbar">
          <div className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari Bitcoin, ETH, Solana..." /></div>
          <select value={currency} onChange={e => setCurrency(e.target.value)}><option value="usd">USD</option><option value="idr">IDR</option><option value="eur">EUR</option></select>
          <select value={sort} onChange={e => setSort(e.target.value)}><option value="market_cap_desc">Market Cap</option><option value="volume_desc">Volume</option><option value="id_asc">Nama A-Z</option></select>
        </div>

        {error && <div className="notice">{error}</div>}
        {loading ? <div className="loading">Memuat data market...</div> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Coin</th><th>Harga</th><th>24h</th><th>Market Cap</th><th>Volume</th><th>7 Hari</th><th></th></tr></thead>
              <tbody>
                {filtered.map((coin) => {
                  const change = coin.price_change_percentage_24h || 0;
                  return <tr key={coin.id}>
                    <td>{coin.market_cap_rank}</td>
                    <td className="coin"><img src={coin.image} alt={coin.name}/><div><b>{coin.name}</b><span>{coin.symbol.toUpperCase()}</span></div></td>
                    <td>{formatMoney(coin.current_price)}</td>
                    <td className={change >= 0 ? 'green' : 'red'}>{change >= 0 ? <TrendingUp size={15}/> : <TrendingDown size={15}/>} {change.toFixed(2)}%</td>
                    <td>{formatCompact(coin.market_cap)}</td>
                    <td>{formatCompact(coin.total_volume)}</td>
                    <td className="spark"><ResponsiveContainer width="100%" height={46}><AreaChart data={miniChartData(coin.sparkline_in_7d?.price)}><Area type="monotone" dataKey="price" strokeWidth={2} fillOpacity={0.12}/></AreaChart></ResponsiveContainer></td>
                    <td><button className={watchlist.includes(coin.id) ? 'star active' : 'star'} onClick={() => toggleWatch(coin.id)}><Star size={16}/></button></td>
                  </tr>
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer><BarChart3 size={16}/> Data market dari CoinGecko public endpoint. Untuk produksi serius, pasang API key/proxy agar rate-limit lebih aman.</footer>
    </main>
  );
}
