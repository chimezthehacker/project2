// ============================================================
// CONFIGURATION — Replace with YOUR real Supabase & Telegram credentials
// ============================================================

const CONFIG = {
  // Supabase — DO NOT add /rest/v1/ to the URL
  SUPABASE_URL: 'https://rcxyxcxmiduqdcmcxcyv.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_lWER7V-b6GQzzTbkWG3lcQ_LKl3ArW0',
  // Telegram
  TELEGRAM_BOT_TOKEN: '8712313945:AAE0emF1et1ocNqiAfq6SOLeqq2FAdKHyLg',
  TELEGRAM_CHAT_ID: '7183958912',

  // Investment Products
  REGULAR_PRODUCTS: [
    { id: 'basic-2k',   name: 'Starter Saver',       price: 2000,   returnPercent: 25, category: 'regular' },
    { id: 'basic-4k',   name: 'Growth Plan',         price: 4000,   returnPercent: 25, category: 'regular' },
    { id: 'basic-8k',   name: 'Smart Investor',      price: 8000,   returnPercent: 25, category: 'regular' },
    { id: 'basic-16k',  name: 'Elite Builder',       price: 16000,  returnPercent: 25, category: 'regular' },
    { id: 'basic-32k',  name: 'Premium Accumulator', price: 32000,  returnPercent: 25, category: 'regular' },
    { id: 'basic-64k',  name: 'Wealth Creator',      price: 64000,  returnPercent: 25, category: 'regular' },
  ],

  VIP_PRODUCTS: [
    { id: 'vip-90k',    name: 'Silver Edge',      price: 90000,    returnPercent: 35, category: 'vip' },
    { id: 'vip-180k',   name: 'Gold Reserve',     price: 180000,   returnPercent: 35, category: 'vip' },
    { id: 'vip-300k',   name: 'Platinum Vault',   price: 300000,   returnPercent: 35, category: 'vip' },
    { id: 'vip-500k',   name: 'Diamond Trust',    price: 500000,   returnPercent: 35, category: 'vip' },
    { id: 'vip-1m',     name: 'Royal Heritage',   price: 1000000,  returnPercent: 35, category: 'vip' },
  ],

  WITHDRAW_MIN: 1000,
  WITHDRAW_MAX: 5000000,
};