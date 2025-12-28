
import { NavLink, Feature, CryptoPrice } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Privacy Policy', path: '/privacy' },
  { name: 'Contact', path: '/contact' },
];

export const FEATURES: Feature[] = [
  {
    title: 'Real-time Prices',
    description: 'Track thousands of cryptocurrencies with live, up-to-the-minute price data directly on your dashboard.',
    icon: 'fa-solid fa-chart-line',
  },
  {
    title: 'Crypto News',
    description: 'Stay informed with aggregated news from major crypto publications and social signals.',
    icon: 'fa-solid fa-newspaper',
  },
  {
    title: 'Smart Alerts',
    description: 'Set custom price thresholds and receive instant push notifications when your targets are hit.',
    icon: 'fa-solid fa-bell',
  },
];

export const SAMPLE_PRICES: CryptoPrice[] = [
  { name: 'Bitcoin', symbol: 'BTC', price: '$64,231.50', change: '+2.4%', color: 'text-green-600' },
  { name: 'Ethereum', symbol: 'ETH', price: '$3,452.12', change: '+1.8%', color: 'text-green-600' },
  { name: 'Solana', symbol: 'SOL', price: '$142.85', change: '-0.5%', color: 'text-red-600' },
];
