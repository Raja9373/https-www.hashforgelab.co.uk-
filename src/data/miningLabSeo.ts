export const HOMEPAGE_SEO = {
  title: 'Free Miner & Crypto Mining Lab (2026) | Simulate BTC, ETH & SOL – HashForge Lab',
  description:
    'Launch the 2026 free miner & browser-based mining lab at HashForge Lab. Simulate BTC, ETH, SOL & 12+ coins with 0W hardware load, no wallet, and free ASIC/GPU calculators.',
  canonical: 'https://www.hashforgelab.co.uk/',
  quickAnswer:
    'Quick Answer: HashForge Lab is a 100% free, 0W browser-based crypto mining lab and simulator. You can run a free miner for Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and 12+ altcoins without buying hardware, connecting a wallet, or paying electricity bills—plus test real 2026 profitability calculators and ASIC/GPU benchmarks risk-free.',
  faqHeading: 'Free Miner & Mining Lab FAQ (2026)',
} as const;

export interface MiningLabFaqItem {
  question: string;
  answer: string;
}

export const MINING_LAB_FAQS: MiningLabFaqItem[] = [
  {
    question: 'How does the HashForge Lab free miner work without hardware?',
    answer:
      'HashForge Lab runs a 0W browser-based simulation that mimics real proof-of-work and proof-of-stake mining dashboards without using your CPU or GPU. You can mine BTC, ETH, SOL, and 12+ coins for educational practice with zero investment, no wallet required, and zero electricity cost.',
  },
  {
    question: 'What tools are included inside the HashForge mining lab?',
    answer:
      'Beyond the free miner simulator, the mining lab includes a crypto profitability calculator (SHA-256, Scrypt, RandomX, and Kaspa), a UK/US/EU electricity break-even kWh calculator, a solo mining block-odds calculator, and 2026 hardware benchmarks for rigs like the Antminer S21 Pro, WhatsMiner M60S, RTX 4090, and Ryzen 9 7950X.',
  },
  {
    question: 'Is the free crypto miner safe and does it pay real money?',
    answer:
      'Yes, it is completely safe because it operates strictly as an educational simulation with 0% hardware load and no downloads or wallet connections. Because no real cryptocurrency is mined or staked, simulated balances are for learning, testing strategies, and comparing rig performance only.',
  },
];

export interface TrendingMiningLink {
  href: string;
  label: string;
  meta: string;
  routeType: 'home' | 'section' | 'path';
  target: string;
}

export const TRENDING_MINING_LINKS: TrendingMiningLink[] = [
  {
    href: 'https://www.hashforgelab.co.uk/',
    label: 'Free Crypto Miner Simulator (BTC, ETH, SOL)',
    meta: '0W browser lab · no wallet',
    routeType: 'home',
    target: '/',
  },
  {
    href: 'https://www.hashforgelab.co.uk/?section=guides',
    label: '2026 Mining Profitability & Break-Even kWh Calculator',
    meta: 'Guides & kWh economics',
    routeType: 'section',
    target: 'guides',
  },
  {
    href: 'https://www.hashforgelab.co.uk/hardware/whatsminer-m60s',
    label: 'WhatsMiner M60S Benchmark (186 TH/s)',
    meta: '3,441 W · 18.5 J/TH ASIC',
    routeType: 'path',
    target: '/hardware/whatsminer-m60s',
  },
];
