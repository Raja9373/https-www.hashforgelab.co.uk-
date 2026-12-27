export const HOMEPAGE_SEO = {
  title: 'Free Miner & Mining Lab (2026) — 0W Online Simulator & UK BTC Calculator',
  description:
    'Launch our free miner & 0W mining lab (2026): simulate BTC, ETH & SOL online with no wallet, plus a free Bitcoin mining calculator UK (£0.24/kWh vs $0.06 hosting verdict).',
  canonical: 'https://www.hashforgelab.co.uk/',
  quickAnswer:
    'Quick Answer: Yes—HashForge Lab is a 100% free miner and 0W browser-based mining lab for 2026 (бесплатный онлайн майнинг). Simulate Bitcoin (BTC), Ethereum (ETH), and Solana (SOL) with no hardware, wallet, or electricity bill, or check our UK Bitcoin mining calculator to compare £0.24/kWh home power versus $0.06/kWh commercial hosting instantly.',
  faqHeading: 'Free Miner, Mining Lab & UK Bitcoin Calculator FAQ (2026)',
} as const;

export interface MiningLabFaqItem {
  question: string;
  answer: string;
}

export const MINING_LAB_FAQS: MiningLabFaqItem[] = [
  {
    question: 'Is this a free miner and online mining lab with no hardware required?',
    answer:
      'Yes. HashForge Lab is a 100% free miner and 0W browser mining lab (бесплатный онлайн майнинг) that lets you simulate Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and 12+ altcoins online. It requires zero GPU or CPU load, no wallet connection, no downloads, and zero electricity bills.',
  },
  {
    question: 'Is Bitcoin mining profitable in the UK at £0.24/kWh in 2026?',
    answer:
      'For most home setups in 2026, no. Using our Bitcoin mining calculator UK preset (£0.24/kWh ≈ $0.305/kWh) at 820 EH/s network hashrate and 3.125 BTC block rewards, an Antminer S21 Pro (234 TH/s, 3,510 W) costs roughly £20.22/day in electricity—exceeding daily BTC revenue unless you use surplus solar or ~$0.06/kWh hosting.',
  },
  {
    question: 'What tools are inside the 2026 HashForge mining lab besides the free miner?',
    answer:
      'Beyond the free online mining simulator, the lab includes 7 calculators—Bitcoin profitability, UK/US/EU electricity break-even kWh, Kaspa, Litecoin + Dogecoin merge mining, Monero CPU, hashrate converter, and solo block odds—plus 8 hardware benchmarks including the Antminer S21 Pro, S21 XP, WhatsMiner M60S, Bitaxe Gamma, RTX 4090, and Ryzen 9 7950X.',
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
    label: 'Free Miner & 0W Online Mining Lab (BTC, ETH, SOL)',
    meta: 'бесплатный онлайн майнинг · 0W',
    routeType: 'home',
    target: '/',
  },
  {
    href: 'https://www.hashforgelab.co.uk/calculators/bitcoin-mining-profitability',
    label: 'Bitcoin Mining Calculator UK (2026 £0.24/kWh Verdict)',
    meta: '820 EH/s · 3.125 BTC math',
    routeType: 'path',
    target: '/calculators/bitcoin-mining-profitability',
  },
  {
    href: 'https://www.hashforgelab.co.uk/hardware/whatsminer-m60s',
    label: 'WhatsMiner M60S Benchmark (186 TH/s · 3,441 W)',
    meta: '18.5 J/TH ASIC ROI',
    routeType: 'path',
    target: '/hardware/whatsminer-m60s',
  },
];
