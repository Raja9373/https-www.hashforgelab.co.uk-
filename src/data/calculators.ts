export interface TariffPreset {
  id: string;
  label: string;
  shortLabel: string;
  region: string;
  currencySymbol: string;
  currencyCode: 'GBP' | 'USD' | 'EUR';
  rateLocal: number;
  /** Baseline USD equivalent per kWh for consistent USD math */
  rateUsd: number;
  fxToUsd: number;
  note: string;
}

export const TARIFF_PRESETS: TariffPreset[] = [
  {
    id: 'uk',
    label: '£0.24/kWh UK',
    shortLabel: 'UK (£0.24)',
    region: 'United Kingdom (Ofgem Baseline)',
    currencySymbol: '£',
    currencyCode: 'GBP',
    rateLocal: 0.24,
    rateUsd: 0.305,
    fxToUsd: 1.27,
    note: 'UK residential price-cap baseline (~$0.305/kWh USD equivalent)'
  },
  {
    id: 'us',
    label: '$0.12/kWh US',
    shortLabel: 'US ($0.12)',
    region: 'United States (EIA Residential Avg)',
    currencySymbol: '$',
    currencyCode: 'USD',
    rateLocal: 0.12,
    rateUsd: 0.12,
    fxToUsd: 1.0,
    note: 'US residential baseline electricity rate'
  },
  {
    id: 'eu',
    label: '€0.30/kWh EU',
    shortLabel: 'EU (€0.30)',
    region: 'European Union (Household Avg)',
    currencySymbol: '€',
    currencyCode: 'EUR',
    rateLocal: 0.30,
    rateUsd: 0.324,
    fxToUsd: 1.08,
    note: 'EU residential baseline (~$0.324/kWh USD equivalent)'
  },
  {
    id: 'hosting',
    label: '$0.06/kWh Hosting',
    shortLabel: 'Hosting ($0.06)',
    region: 'Industrial Colocation / Hosting',
    currencySymbol: '$',
    currencyCode: 'USD',
    rateLocal: 0.06,
    rateUsd: 0.06,
    fxToUsd: 1.0,
    note: 'Commercial hydro/stranded-gas ASIC hosting facility tariff'
  }
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface RelatedLink {
  href: string;
  label: string;
  category: 'Calculator' | 'Hardware';
  meta: string;
}

export type CalculatorSlug =
  | 'bitcoin-mining-profitability'
  | 'kaspa-mining-calculator'
  | 'litecoin-dogecoin-merge-mining'
  | 'monero-cpu-mining-calculator'
  | 'hashrate-converter'
  | 'mining-electricity-cost'
  | 'solo-mining-odds';

export interface CalculatorPageConfig {
  slug: CalculatorSlug;
  path: string;
  title: string;
  metaDescription: string;
  h1: string;
  quickAnswer?: string;
  shortName: string;
  directoryDescription: string;
  category: string;
  algorithm: string;
  coinSymbol: string;
  coinName: string;
  baselineUpdated: string;
  /** Default calculator inputs */
  defaultHashrate: number;
  hashrateUnit: 'TH/s' | 'GH/s' | 'KH/s' | 'MH/s';
  defaultPowerWatts: number;
  defaultPoolFeePct: number;
  defaultCoinPriceUsd: number;
  /** Baseline network metrics for static deterministic calculations */
  networkHashrateLabel: string;
  networkDifficultyLabel: string;
  blockRewardLabel: string;
  blockTimeSeconds: number;
  /** Daily coin output per 1 unit of hashrateUnit at baseline difficulty */
  baselineCoinsPerUnitPerDay: number;
  /** Optional secondary merged-mining coin (e.g., DOGE with LTC) */
  mergedCoin?: {
    symbol: string;
    name: string;
    defaultPriceUsd: number;
    blockRewardLabel: string;
    baselineCoinsPerUnitPerDay: number;
  };
  formulaBreakdown: {
    summary: string;
    equation: string;
    variables: Array<{ name: string; explanation: string }>;
    riskNote: string;
  };
  faqs: FaqEntry[];
  relatedLinks: RelatedLink[];
}

export const CALCULATOR_PAGES: CalculatorPageConfig[] = [
  {
    slug: 'bitcoin-mining-profitability',
    path: '/calculators/bitcoin-mining-profitability',
    title: 'Bitcoin Mining Calculator UK (2026): £0.24/kWh Profit Verdict & 3.125 BTC Math',
    metaDescription:
      '2026 Bitcoin mining calculator UK: compare daily SHA-256 profit at £0.24/kWh UK, $0.12 US, €0.30 EU & $0.06 hosting using 820 EH/s / 114.2 T difficulty and 3.125 BTC rewards.',
    h1: 'Bitcoin Mining Calculator UK (2026)',
    quickAnswer:
      'Quick Answer: No—standard home Bitcoin mining is usually unprofitable in the UK in 2026 at £0.24/kWh (~$0.305/kWh). At 820 EH/s difficulty and 3.125 BTC block rewards, an Antminer S21 Pro (234 TH/s, 3,510 W) burns about £20.22/day in power. Switch the preset to $0.06/kWh hosting or solar power to compare real break-even profit.',
    shortName: 'Bitcoin Mining Calculator UK',
    directoryDescription: 'SHA-256 daily BTC revenue, 2026 difficulty baseline, power draw & break-even $/kWh.',
    category: 'SHA-256 Profitability',
    algorithm: 'SHA-256',
    coinSymbol: 'BTC',
    coinName: 'Bitcoin',
    baselineUpdated: 'December 2026 Baseline',
    defaultHashrate: 234,
    hashrateUnit: 'TH/s',
    defaultPowerWatts: 3510,
    defaultPoolFeePct: 1.0,
    defaultCoinPriceUsd: 92000,
    networkHashrateLabel: '820 EH/s',
    networkDifficultyLabel: '114.2 T',
    blockRewardLabel: '3.125 BTC + fees (~3.18 BTC)',
    blockTimeSeconds: 600,
    // 144 blocks/day * 3.18 BTC / 820,000,000 TH/s = 0.0000005584 BTC per TH/s/day
    baselineCoinsPerUnitPerDay: 0.0000005584,
    formulaBreakdown: {
      summary:
        'Bitcoin mining profitability compares your proportional share of the global SHA-256 hashprice against your continuous wall-power electricity draw and mining pool fee.',
      equation:
        'Daily Net Profit = [(Your TH/s ÷ Network TH/s) × 144 × Block Reward × (1 − Pool Fee)] × BTC Price − [(Watts ÷ 1000) × 24 × Electricity Tariff]',
      variables: [
        {
          name: 'Block Reward (3.125 BTC + Tx Fees)',
          explanation:
            'Following the April 2024 halving, each Bitcoin block mints 3.125 BTC plus variable transaction fees (modeled at ~3.18 BTC total per 10-minute block).'
        },
        {
          name: 'Network Difficulty & Hashrate (114.2 T / ~820 EH/s)',
          explanation:
            'Bitcoin recalibrates difficulty every 2,016 blocks (~14 days). Higher global hashrate reduces BTC earned per TH/s proportionally.'
        },
        {
          name: 'Power Draw in Watts & Efficiency (J/TH)',
          explanation:
            'Joules per terahash (Watts ÷ TH/s) determines your electricity break-even ceiling. Sub-15 J/TH ASICs survive higher tariffs than older 25–30 J/TH rigs.'
        },
        {
          name: 'Pool Fee % & Regional Electricity Tariff',
          explanation:
            'FPPS pools typically charge 1%–2%. UK residential power (£0.24/kWh) costs over 5× more per day than commercial $0.06/kWh colocation.'
        }
      ],
      riskNote:
        'Baseline network metrics are static verified reference values for 100% client-side offline calculation. Real-world BTC yields fluctuate every 2,016 blocks with difficulty adjustments, mempool fee spikes, hardware downtime, and BTC spot price volatility.'
    },
    faqs: [
      {
        question: 'Is home Bitcoin mining profitable in the UK in 2026?',
        answer:
          'At typical UK residential tariffs around £0.24/kWh (~$0.305/kWh), standard industrial ASIC miners like the Antminer S21 Pro run at a net loss because electricity exceeds daily hashprice revenue. Home Bitcoin mining in the UK is generally only cost-effective with excess off-grid solar, dynamic negative-price agile tariffs, or dual-purpose space heating.'
      },
      {
        question: 'What electricity rate do I need to mine Bitcoin profitably?',
        answer:
          'Modern 13.5–15 J/TH ASICs (such as Antminer S21 XP or S21 Pro) typically require electricity below $0.08–$0.11/kWh to stay comfortably cash-flow positive after pool fees. Older 20+ J/TH rigs generally need sub-$0.06/kWh commercial hosting.'
      },
      {
        question: 'Can I mine Bitcoin on a regular laptop or gaming GPU?',
        answer:
          'No. Because the Bitcoin network operates above 800 EH/s using dedicated SHA-256 ASICs, a consumer CPU or GPU contributes a microscopic fraction of a cent per year while consuming far more in electricity. Use our zero-load browser simulator to learn SHA-256 mechanics safely.'
      },
      {
        question: 'How often does Bitcoin mining difficulty change?',
        answer:
          'Bitcoin automatically adjusts its mining difficulty every 2,016 blocks (roughly every two weeks) to keep average block intervals near 10 minutes regardless of how much global hashrate joins or leaves the network.'
      }
    ],
    relatedLinks: [
      { href: '/hardware/antminer-s21-pro', label: 'Antminer S21 Pro Benchmark & ROI', category: 'Hardware', meta: '234 TH/s · 3,510 W' },
      { href: '/hardware/antminer-s21-xp', label: 'Antminer S21 XP Profit Calculator', category: 'Hardware', meta: '270 TH/s · 3,645 W' },
      { href: '/hardware/whatsminer-m60s', label: 'WhatsMiner M60S Profitability', category: 'Hardware', meta: '186 TH/s · 3,441 W' },
      { href: '/hardware/bitaxe-gamma', label: 'Bitaxe Gamma Home Solo Miner', category: 'Hardware', meta: '1.2 TH/s · 18 W' },
      { href: '/calculators/solo-mining-odds', label: 'Bitcoin Solo Mining Block Odds', category: 'Calculator', meta: 'Poisson probability' },
      { href: '/calculators/mining-electricity-cost', label: 'Mining Electricity & Break-Even kWh', category: 'Calculator', meta: 'UK, US & EU tariffs' }
    ]
  },
  {
    slug: 'kaspa-mining-calculator',
    path: '/calculators/kaspa-mining-calculator',
    title: 'Free Kaspa (KAS) Mining Calculator — Hashrate & Electricity ROI',
    metaDescription:
      'Estimate Kaspa (KAS) kHeavyHash ASIC mining revenue, electricity cost, and ROI using 2026 baseline network hashrate and chromatic emission schedule.',
    h1: 'Kaspa (KAS) Mining Profitability Calculator',
    shortName: 'Kaspa (KAS) Mining Calculator',
    directoryDescription: 'kHeavyHash ASIC yield calculator with chromatic emission schedule and power ROI.',
    category: 'kHeavyHash ASIC',
    algorithm: 'kHeavyHash (BlockDAG)',
    coinSymbol: 'KAS',
    coinName: 'Kaspa',
    baselineUpdated: 'December 2026 Baseline',
    defaultHashrate: 12,
    hashrateUnit: 'TH/s',
    defaultPowerWatts: 3400,
    defaultPoolFeePct: 1.0,
    defaultCoinPriceUsd: 0.14,
    networkHashrateLabel: '1.25 EH/s',
    networkDifficultyLabel: '1.25 EH/s eq.',
    blockRewardLabel: '~55 KAS/sec chromatic phase',
    blockTimeSeconds: 1,
    // ~4,752,000 KAS/day / 1,250,000 TH/s = 3.8016 KAS per TH/s/day
    baselineCoinsPerUnitPerDay: 3.8016,
    formulaBreakdown: {
      summary:
        'Kaspa runs the GHOSTDAG BlockDAG protocol using the optical-ready kHeavyHash algorithm, producing rapid blocks with a smooth monthly chromatic emission reduction.',
      equation:
        'Daily Net Profit = [(Your TH/s ÷ Network TH/s) × Daily KAS Emission × (1 − Pool Fee)] × KAS Price − [(Watts ÷ 1000) × 24 × Electricity Tariff]',
      variables: [
        {
          name: 'Chromatic Block Emission',
          explanation:
            'Instead of abrupt 4-year halvings, Kaspa smoothly reduces block rewards every month by a factor of (1/2)^(1/12), halving issuance once per year.'
        },
        {
          name: 'kHeavyHash Network Hashrate (~1.25 EH/s)',
          explanation:
            'Industrial KS5-series and Bitmain KS5 Pro ASICs dominate kHeavyHash, pushing global hashrate into the exahash range.'
        },
        {
          name: 'ASIC Power Consumption (Watts)',
          explanation:
            'Mid-to-high-tier Kaspa ASICs draw 3,000W–3,500W continuously (72–84 kWh/day), making power cost the deciding factor in long-term ROI.'
        },
        {
          name: 'Pool Fee % & Stale Share Overhead',
          explanation:
            'Because Kaspa blocks propagate rapidly, selecting a low-latency mining pool close to your region minimizes stale shares alongside the standard 1% pool fee.'
        }
      ],
      riskNote:
        'Kaspa emissions decrease smoothly every month via its chromatic schedule. Always stress-test your hardware payback period against lower future KAS/TH yields and rising kHeavyHash difficulty.'
    },
    faqs: [
      {
        question: 'Can you still mine Kaspa (KAS) with GPUs in 2026?',
        answer:
          'No. Dedicated kHeavyHash ASICs such as the IceRiver KS5L deliver terahashes per second compared to megahashes on GPUs, making GPU Kaspa mining unprofitable even with free electricity.'
      },
      {
        question: 'How does Kaspa’s chromatic halving affect mining rewards?',
        answer:
          'Kaspa reduces its block reward slightly every single month so that annual issuance halves every 12 months. As a result, the number of KAS earned per TH/s naturally trends downward over time.'
      },
      {
        question: 'How much electricity does a 12 TH/s Kaspa miner use per month?',
        answer:
          'A 3,400 W unit like the IceRiver KS5L consumes 81.6 kWh per day or roughly 2,448 kWh per month. At $0.12/kWh US residential power that equals ~$294/month; at £0.24/kWh UK power it exceeds £587/month.'
      },
      {
        question: 'What pool fee is typical for Kaspa mining?',
        answer:
          'Most PPLNS and SOLO Kaspa pools charge between 0.75% and 1.0% fees. Choosing a geographically close stratum server reduces orphan/stale share loss on high-BPS BlockDAG networks.'
      }
    ],
    relatedLinks: [
      { href: '/hardware/iceriver-ks5l', label: 'IceRiver KS5L Benchmark & Profit', category: 'Hardware', meta: '12 TH/s · 3,400 W' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: 'SHA-256 · 2026' },
      { href: '/calculators/litecoin-dogecoin-merge-mining', label: 'LTC & DOGE Merge-Mining Calculator', category: 'Calculator', meta: 'Scrypt AuxPoW' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Unit Converter (MH to EH)', category: 'Calculator', meta: '7 metric units' },
      { href: '/calculators/mining-electricity-cost', label: 'Mining Electricity Cost Calculator', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/hardware/antminer-l9', label: 'Antminer L9 Scrypt Miner ROI', category: 'Hardware', meta: '16 GH/s · 3,360 W' }
    ]
  },
  {
    slug: 'litecoin-dogecoin-merge-mining',
    path: '/calculators/litecoin-dogecoin-merge-mining',
    title: 'Free Litecoin (LTC) & Dogecoin (DOGE) Scrypt Mining Calculator',
    metaDescription:
      'Calculate combined Litecoin (LTC) and Dogecoin (DOGE) Auxiliary Proof-of-Work (AuxPoW) Scrypt mining revenue, daily electricity bills, and net profit.',
    h1: 'Litecoin (LTC) & Dogecoin (DOGE) Merge-Mining Calculator',
    shortName: 'Litecoin & Dogecoin Scrypt Calculator',
    directoryDescription: 'Simultaneous AuxPoW Scrypt revenue breakdown for both LTC and DOGE rewards.',
    category: 'Scrypt AuxPoW',
    algorithm: 'Scrypt (AuxPoW Merge)',
    coinSymbol: 'LTC',
    coinName: 'Litecoin',
    baselineUpdated: 'December 2026 Baseline',
    defaultHashrate: 16,
    hashrateUnit: 'GH/s',
    defaultPowerWatts: 3360,
    defaultPoolFeePct: 1.5,
    defaultCoinPriceUsd: 95,
    networkHashrateLabel: '2.10 PH/s (Scrypt)',
    networkDifficultyLabel: '62.5 M (LTC)',
    blockRewardLabel: '6.25 LTC + 10,000 DOGE',
    blockTimeSeconds: 150,
    // LTC: 576 blocks/day * 6.25 LTC / 2,100,000 GH/s = 0.001714 LTC per GH/s/day
    baselineCoinsPerUnitPerDay: 0.001714,
    mergedCoin: {
      symbol: 'DOGE',
      name: 'Dogecoin',
      defaultPriceUsd: 0.24,
      blockRewardLabel: '10,000 DOGE / min',
      // DOGE: 1440 blocks/day * 10,000 DOGE / 2,100,000 GH/s = 6.857 DOGE per GH/s/day
      baselineCoinsPerUnitPerDay: 6.857
    },
    formulaBreakdown: {
      summary:
        'Through Auxiliary Proof-of-Work (AuxPoW), a single Scrypt ASIC secures both the Litecoin and Dogecoin blockchains simultaneously with zero extra electricity cost.',
      equation:
        'Daily Net Profit = [(LTC/day × LTC Price) + (DOGE/day × DOGE Price)] × (1 − Pool Fee) − [(Watts ÷ 1000) × 24 × Electricity Tariff]',
      variables: [
        {
          name: 'Litecoin Primary Reward (6.25 LTC / 2.5 min)',
          explanation:
            'Litecoin mints roughly 576 blocks per day at 6.25 LTC per block following its August 2023 halving.'
        },
        {
          name: 'Dogecoin Merged Reward (10,000 DOGE / 1 min)',
          explanation:
            'Dogecoin issues a fixed 10,000 DOGE every minute (~14.4M DOGE/day). In many market cycles, DOGE accounts for over 75% of total Scrypt miner revenue.'
        },
        {
          name: 'Scrypt Network Hashrate (~2.1 PH/s)',
          explanation:
            'Both chains share virtually identical Scrypt hashrate because all major Scrypt pools merge-mine LTC and DOGE together.'
        },
        {
          name: 'Watts & Pool Fee (1%–2% FPPS)',
          explanation:
            'Modern Scrypt ASICs like the Antminer L9 achieve ~0.21 J/MH efficiency across 3,360W continuous load.'
        }
      ],
      riskNote:
        'Because Dogecoin contributes the largest portion of Scrypt merge-mining revenue, daily USD profitability is highly sensitive to DOGE market price movements and new Scrypt ASIC batch deployments.'
    },
    faqs: [
      {
        question: 'How does Litecoin and Dogecoin merge mining work?',
        answer:
          'Both networks use the Scrypt hashing algorithm. With Auxiliary Proof-of-Work (AuxPoW), your mining pool submits valid Scrypt work to both the Litecoin and Dogecoin blockchains at the same time—earning LTC and DOGE simultaneously with no extra power draw.'
      },
      {
        question: 'Which coin pays more in Scrypt merge mining: LTC or DOGE?',
        answer:
          'At baseline 2026 prices and block rewards (6.25 LTC every 2.5 minutes vs. 10,000 DOGE every 1 minute), Dogecoin typically generates 70% to 85% of a Scrypt ASIC’s combined daily gross revenue.'
      },
      {
        question: 'What is the most efficient Scrypt ASIC for LTC + DOGE?',
        answer:
          'The Bitmain Antminer L9 (16 GH/s at 3,360 W, or 210 J/GH) is one of the benchmark flagship Scrypt miners, significantly outperforming older L7 units in joules per gigahash.'
      },
      {
        question: 'Do I need separate wallets for Litecoin and Dogecoin?',
        answer:
          'Most merged-mining pools let you enter both an LTC payout address and a DOGE payout address (or auto-convert both rewards into BTC/LTC/USDT depending on pool settings).'
      }
    ],
    relatedLinks: [
      { href: '/hardware/antminer-l9', label: 'Antminer L9 Benchmark & Daily Profit', category: 'Hardware', meta: '16 GH/s · 3,360 W' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: 'SHA-256 · 2026' },
      { href: '/calculators/kaspa-mining-calculator', label: 'Kaspa (KAS) Mining Calculator', category: 'Calculator', meta: 'kHeavyHash' },
      { href: '/calculators/mining-electricity-cost', label: 'Mining Electricity & Break-Even kWh', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Converter (MH/s to PH/s)', category: 'Calculator', meta: 'Exact conversions' },
      { href: '/hardware/antminer-s21-pro', label: 'Antminer S21 Pro SHA-256 Profit', category: 'Hardware', meta: '234 TH/s · 3,510 W' }
    ]
  },
  {
    slug: 'monero-cpu-mining-calculator',
    path: '/calculators/monero-cpu-mining-calculator',
    title: 'Free Monero (XMR) RandomX CPU Mining Calculator (No Signup)',
    metaDescription:
      'Calculate Monero (XMR) RandomX CPU mining earnings, Ryzen & Intel hashrate benchmarks, and electricity cost with zero signup using 0.6 XMR tail emission specs.',
    h1: 'Monero (XMR) RandomX CPU Mining Calculator',
    shortName: 'Monero (XMR) CPU Calculator',
    directoryDescription: 'ASIC-resistant RandomX CPU earnings with 0.6 XMR tail emission and Ryzen presets.',
    category: 'RandomX CPU',
    algorithm: 'RandomX (CPU-Optimized)',
    coinSymbol: 'XMR',
    coinName: 'Monero',
    baselineUpdated: 'December 2026 Baseline',
    defaultHashrate: 21.5,
    hashrateUnit: 'KH/s',
    defaultPowerWatts: 145,
    defaultPoolFeePct: 0.5,
    defaultCoinPriceUsd: 185,
    networkHashrateLabel: '3.10 GH/s (3,100,000 KH/s)',
    networkDifficultyLabel: '372 G',
    blockRewardLabel: '0.60 XMR Tail Emission',
    blockTimeSeconds: 120,
    // 720 blocks/day * 0.6 XMR / 3,100,000 KH/s = 0.00013935 XMR per KH/s/day
    baselineCoinsPerUnitPerDay: 0.00013935,
    formulaBreakdown: {
      summary:
        'Monero uses the memory-hard RandomX algorithm designed specifically for general-purpose x86 CPUs with large L3 caches, backed by a permanent 0.6 XMR tail emission.',
      equation:
        'Daily Net Profit = [(Your KH/s ÷ Network KH/s) × 720 × 0.60 XMR × (1 − Pool Fee)] × XMR Price − [(Watts ÷ 1000) × 24 × Electricity Tariff]',
      variables: [
        {
          name: 'Permanent Tail Emission (0.60 XMR / 2 min)',
          explanation:
            'Monero emits a perpetual 0.60 XMR every 2 minutes (~432 XMR/day) so miners always have a predictable base block reward.'
        },
        {
          name: 'CPU L3 Cache & RandomX Hashrate (KH/s)',
          explanation:
            'Each RandomX mining thread requires 2 MB of fast L3 cache. High-cache AMD Ryzen 9 and EPYC processors lead KH/s per Watt efficiency.'
        },
        {
          name: 'Total System Wall Power (Watts)',
          explanation:
            'Always measure full wall power (CPU + motherboard + RAM + PSU efficiency), not just CPU TDP, when evaluating profitability.'
        },
        {
          name: 'P2Pool (0% Fee) vs. Centralized Pools',
          explanation:
            'Decentralized P2Pool offers 0% pool fees and direct coinbase payouts, while traditional pools typically charge 0.5%–1.0%.'
        }
      ],
      riskNote:
        'CPU mining margins are thin on residential electricity tariffs. Undervolting via AMD Eco Mode / Curve Optimizer dramatically improves KH/s per Watt and extends desktop CPU lifespan.'
    },
    faqs: [
      {
        question: 'Is Monero (XMR) CPU mining profitable in 2026?',
        answer:
          'On residential UK (£0.24/kWh) or EU (€0.30/kWh) power, Monero CPU mining usually earns less than the electricity bill. However, with undervolted AMD Ryzen 9 chips on low-cost power ($0.06/kWh or surplus solar), users can mine small net-positive amounts while supporting network decentralization.'
      },
      {
        question: 'Why are AMD Ryzen CPUs faster at Monero RandomX than GPUs?',
        answer:
          'RandomX relies on random code execution, branch prediction, and 2 MB of L3 cache per thread—architectural strengths of modern x86 CPUs like the Ryzen 9 7950X (64 MB L3 cache) that GPUs cannot execute efficiently.'
      },
      {
        question: 'How much XMR does a Ryzen 9 7950X mine per day?',
        answer:
          'At ~21.5 KH/s against a ~3.1 GH/s global network, a tuned Ryzen 9 7950X yields roughly 0.0030 XMR per day (~$0.55 gross at $185/XMR) before subtracting ~3.48 kWh/day of system electricity.'
      },
      {
        question: 'Does HashForge Lab run real CPU mining on my device?',
        answer:
          'No. This calculator is 100% mathematical and runs with zero CPU mining load. Our interactive Mining Lab simulator also uses safe zero-load browser math so your computer never overheats.'
      }
    ],
    relatedLinks: [
      { href: '/hardware/amd-ryzen-9-7950x', label: 'AMD Ryzen 9 7950X RandomX Benchmark', category: 'Hardware', meta: '21.5 KH/s · 145 W' },
      { href: '/hardware/nvidia-rtx-4090', label: 'NVIDIA RTX 4090 GPU Mining Benchmark', category: 'Hardware', meta: 'Multi-algo · 300 W' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: 'SHA-256 · 2026' },
      { href: '/calculators/solo-mining-odds', label: 'Solo Mining Block Odds Calculator', category: 'Calculator', meta: 'BTC, XMR & KAS' },
      { href: '/calculators/mining-electricity-cost', label: 'Electricity Cost & Break-Even kWh', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Unit Converter', category: 'Calculator', meta: 'H/s to EH/s' }
    ]
  },
  {
    slug: 'hashrate-converter',
    path: '/calculators/hashrate-converter',
    title: 'Free Hashrate Converter (H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s)',
    metaDescription:
      'Instantly convert cryptocurrency mining hashrate units between H/s, KH/s, MH/s, GH/s, TH/s, PH/s, and EH/s with exact powers of 1,000 and ASIC/CPU benchmarks.',
    h1: 'Crypto Mining Hashrate Converter',
    shortName: 'Hashrate Unit Converter',
    directoryDescription: 'Instant SI metric conversion across H/s, KH/s, MH/s, GH/s, TH/s, PH/s, and EH/s.',
    category: 'Metric Utility',
    algorithm: 'All PoW Algorithms',
    coinSymbol: 'H/s',
    coinName: 'Hashrate',
    baselineUpdated: 'SI Decimal Standard (10³ steps)',
    defaultHashrate: 234,
    hashrateUnit: 'TH/s',
    defaultPowerWatts: 3510,
    defaultPoolFeePct: 0,
    defaultCoinPriceUsd: 0,
    networkHashrateLabel: '1,000× per unit step',
    networkDifficultyLabel: 'Base-10 SI Prefixes',
    blockRewardLabel: 'Algorithm-agnostic',
    blockTimeSeconds: 600,
    baselineCoinsPerUnitPerDay: 0,
    formulaBreakdown: {
      summary:
        'Cryptocurrency hashrate measures how many cryptographic hash attempts a miner computes per second. Unlike binary RAM bytes (1,024), mining hashrate uses standard SI decimal powers of 1,000.',
      equation:
        'Target Unit = Input Hashrate × 10^(3 × [Input Exponent − Target Exponent])',
      variables: [
        {
          name: 'H/s → KH/s → MH/s (10⁰ to 10⁶)',
          explanation:
            'Typical for CPU-bound algorithms like Monero RandomX (KH/s) and memory-hard GPU algorithms like KawPow or Ethash (MH/s).'
        },
        {
          name: 'GH/s → TH/s (10⁹ to 10¹²)',
          explanation:
            'Standard range for Scrypt ASICs (Antminer L9 at 16 GH/s), kHeavyHash ASICs (KS5L at 12 TH/s), and Bitcoin SHA-256 ASICs (S21 Pro at 234 TH/s).'
        },
        {
          name: 'PH/s → EH/s (10¹⁵ to 10¹⁸)',
          explanation:
            'Used for mining farms, large pools, and full global networks (e.g., Litecoin/Dogecoin ~2.1 PH/s, Bitcoin ~820 EH/s).'
        },
        {
          name: 'Cross-Algorithm Caveat',
          explanation:
            'Never compare raw hashrate across different algorithms: 16 GH/s on Scrypt is not directly comparable to 16 GH/s on SHA-256 because each hash function has different computational complexity.'
        }
      ],
      riskNote:
        'Hashrate units are strictly decimal (1 TH/s = 1,000 GH/s = 1,000,000 MH/s). Always verify that you compare hardware efficiency (J/TH, J/GH, or H/W) within the exact same Proof-of-Work algorithm.'
    },
    faqs: [
      {
        question: 'How many GH/s are in 1 TH/s?',
        answer:
          'There are exactly 1,000 GH/s (gigahashes per second) in 1 TH/s (terahash per second). Mining hashrates follow SI decimal steps of 1,000, not 1,024.'
      },
      {
        question: 'How many TH/s make 1 PH/s and 1 EH/s?',
        answer:
          '1 PH/s (petahash per second) equals 1,000 TH/s. 1 EH/s (exahash per second) equals 1,000 PH/s or 1,000,000 TH/s.'
      },
      {
        question: 'Why is Bitcoin measured in TH/s while Monero is measured in KH/s?',
        answer:
          'Bitcoin’s SHA-256 is simple enough to implement on specialized silicon ASICs capable of hundreds of trillions of hashes per second. Monero’s RandomX is intentionally memory-hard and CPU-bound, so high-end processors compute tens of thousands of hashes per second (KH/s).'
      },
      {
        question: 'How do I convert hashrate into efficiency (J/TH)?',
        answer:
          'Divide your miner’s wall power consumption in Watts by its hashrate in TH/s. For example, an Antminer S21 Pro drawing 3,510 W at 234 TH/s achieves 3,510 ÷ 234 = 15.0 J/TH.'
      }
    ],
    relatedLinks: [
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: 'SHA-256 TH/s' },
      { href: '/calculators/kaspa-mining-calculator', label: 'Kaspa (KAS) Mining Calculator', category: 'Calculator', meta: 'kHeavyHash TH/s' },
      { href: '/calculators/litecoin-dogecoin-merge-mining', label: 'LTC & DOGE Scrypt Calculator', category: 'Calculator', meta: 'Scrypt GH/s' },
      { href: '/calculators/monero-cpu-mining-calculator', label: 'Monero (XMR) CPU Calculator', category: 'Calculator', meta: 'RandomX KH/s' },
      { href: '/hardware/antminer-s21-xp', label: 'Antminer S21 XP (270 TH/s)', category: 'Hardware', meta: '13.5 J/TH flagship' },
      { href: '/calculators/solo-mining-odds', label: 'Solo Mining Block Odds Calculator', category: 'Calculator', meta: 'Probability math' }
    ]
  },
  {
    slug: 'mining-electricity-cost',
    path: '/calculators/mining-electricity-cost',
    title: 'Crypto Mining Electricity Cost & Break-Even kWh Calculator (UK, US, EU)',
    metaDescription:
      'Calculate daily, monthly, and yearly crypto mining electricity bills, kWh consumption, BTU heat output, and break-even tariff across UK (£0.24), US ($0.12), EU (€0.30), and Hosting ($0.06).',
    h1: 'Crypto Mining Electricity Cost & Break-Even kWh Calculator',
    shortName: 'Mining Electricity & kWh Cost Calculator',
    directoryDescription: 'Multi-rig kWh billing, cooling overhead (PUE), BTU heat output & break-even $/kWh.',
    category: 'Power & Tariff Analysis',
    algorithm: 'All ASIC, GPU & CPU Rigs',
    coinSymbol: 'kWh',
    coinName: 'Electricity',
    baselineUpdated: '2026 UK / US / EU Tariff Presets',
    defaultHashrate: 234,
    hashrateUnit: 'TH/s',
    defaultPowerWatts: 3510,
    defaultPoolFeePct: 0,
    defaultCoinPriceUsd: 0,
    networkHashrateLabel: 'kWh = (W × Hours) ÷ 1,000',
    networkDifficultyLabel: '1 Watt = 3.412 BTU/hr',
    blockRewardLabel: 'Break-Even = Gross Rev ÷ kWh',
    blockTimeSeconds: 3600,
    baselineCoinsPerUnitPerDay: 0,
    formulaBreakdown: {
      summary:
        'Electricity accounts for 70%–95% of ongoing Proof-of-Work operating expenses. Computing exact kWh consumption including PSU inefficiency and cooling overhead prevents costly surprises.',
      equation:
        'Daily Power Cost = (Watts × Rig Count × Hours/Day × PUE ÷ 1,000) × Tariff per kWh | Break-Even Rate = Gross Daily Revenue ÷ Daily kWh',
      variables: [
        {
          name: 'Continuous Power Draw (Watts)',
          explanation:
            'Measure actual power at the wall socket with a meter rather than relying solely on software TDP; power supplies typically lose 6%–10% as heat.'
        },
        {
          name: 'Cooling & Infrastructure Overhead (PUE)',
          explanation:
            'A Power Usage Effectiveness (PUE) of 1.00 reflects raw rig draw; 1.08–1.20 accounts for exhaust fans, immersion pumps, or air conditioning.'
        },
        {
          name: 'Regional Tariff Presets (UK / US / EU / Hosting)',
          explanation:
            'Compare residential tariffs (£0.24/kWh UK, $0.12/kWh US, €0.30/kWh EU) directly against $0.06/kWh commercial ASIC hosting.'
        },
        {
          name: 'Thermal Heat Output (BTU/hr)',
          explanation:
            'Nearly 100% of electrical energy consumed by a mining rig converts into heat at 3.412 BTU/hr per Watt—a 3,510 W ASIC outputs ~11,976 BTU/hr.'
        }
      ],
      riskNote:
        'Residential electrical circuits have strict continuous load limits (80% continuous rule: ~2,400W on a standard UK 13A/230V plug, ~1,440W on a US 15A/120V circuit). Always consult a qualified electrician before deploying 3,000W+ ASIC hardware.'
    },
    faqs: [
      {
        question: 'How much does it cost to run a 3,500W Bitcoin miner in the UK?',
        answer:
          'A 3,500W miner running 24/7 uses 84 kWh per day (2,520 kWh per month). At the UK £0.24/kWh baseline tariff, that costs £20.16 per day or roughly £604.80 per month—excluding any extra exhaust cooling.'
      },
      {
        question: 'How do I calculate my break-even electricity price ($/kWh)?',
        answer:
          'Divide your rig’s daily gross mining revenue (after pool fees) by its daily kilowatt-hour consumption. For example, if a rig earns $11.80/day and uses 84.24 kWh/day, your break-even tariff is $11.80 ÷ 84.24 = $0.140/kWh.'
      },
      {
        question: 'How much heat does a crypto mining rig produce?',
        answer:
          'Every 1 Watt of continuous electrical draw produces 3.412 BTU/hr of heat. A 3,510 W Antminer S21 Pro generates roughly 11,976 BTU/hr—equivalent to running two full-power residential electric space heaters 24 hours a day.'
      },
      {
        question: 'What is PUE (Power Usage Effectiveness) in mining?',
        answer:
          'PUE is the ratio of total facility energy (rigs + fans + AC + networking) to mining rig energy alone. Well-ventilated hydro or immersion facilities run at 1.03–1.08 PUE, while air-conditioned rooms can exceed 1.25.'
      }
    ],
    relatedLinks: [
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: 'SHA-256 net ROI' },
      { href: '/hardware/antminer-s21-pro', label: 'Antminer S21 Pro Power & Profit', category: 'Hardware', meta: '3,510 W · 84.2 kWh/day' },
      { href: '/hardware/bitaxe-gamma', label: 'Bitaxe Gamma Ultra-Low Power Miner', category: 'Hardware', meta: '18 W · 0.43 kWh/day' },
      { href: '/hardware/nvidia-rtx-4090', label: 'NVIDIA RTX 4090 Power Benchmark', category: 'Hardware', meta: '300 W tuned GPU' },
      { href: '/calculators/litecoin-dogecoin-merge-mining', label: 'LTC & DOGE Scrypt Profit Calculator', category: 'Calculator', meta: '3,360 W Scrypt' },
      { href: '/calculators/monero-cpu-mining-calculator', label: 'Monero (XMR) CPU Power Calculator', category: 'Calculator', meta: '145 W Ryzen' }
    ]
  },
  {
    slug: 'solo-mining-odds',
    path: '/calculators/solo-mining-odds',
    title: 'Bitcoin & Altcoin Solo Mining Block Odds Calculator',
    metaDescription:
      'Calculate exact mathematical odds of finding a solo block on Bitcoin (BTC), Kaspa (KAS), Litecoin (LTC), or Monero (XMR) with Bitaxe Gamma, NerdQaxe, or full ASIC rigs.',
    h1: 'Bitcoin & Altcoin Solo Mining Block Odds Calculator',
    shortName: 'Solo Mining Block Odds Calculator',
    directoryDescription: 'Exact Poisson probability per block, day, month & year for Bitaxe and solo ASICs.',
    category: 'Probability & Lottery Mining',
    algorithm: 'SHA-256 · kHeavyHash · Scrypt · RandomX',
    coinSymbol: 'BTC',
    coinName: 'Solo Block',
    baselineUpdated: 'December 2026 Network Baselines',
    defaultHashrate: 1.2,
    hashrateUnit: 'TH/s',
    defaultPowerWatts: 18,
    defaultPoolFeePct: 2.0,
    defaultCoinPriceUsd: 92000,
    networkHashrateLabel: '820 EH/s (BTC baseline)',
    networkDifficultyLabel: '114.2 T (BTC)',
    blockRewardLabel: '3.125 BTC (~$287,500)',
    blockTimeSeconds: 600,
    baselineCoinsPerUnitPerDay: 0.0000005584,
    formulaBreakdown: {
      summary:
        'Solo mining is a memoryless Poisson process: every single hash attempt has an independent probability of meeting the network target regardless of how long your rig has already been running.',
      equation:
        'P(≥ 1 Block in Period) = 1 − e^(−λ), where λ = (Your Hashrate ÷ Network Hashrate) × Blocks in Period',
      variables: [
        {
          name: 'Single-Block Probability (p)',
          explanation:
            'Your exact share of global network hashrate: p = Your Hashrate ÷ Network Hashrate. For a 1.2 TH/s Bitaxe on an 820 EH/s Bitcoin network, p ≈ 1 in 683,333,333 per block.'
        },
        {
          name: 'Expected Blocks in Period (λ)',
          explanation:
            'Multiply p by the number of blocks mined in a day (144 for BTC), month (4,320), or year (52,560) to get the Poisson rate parameter λ.'
        },
        {
          name: 'Memoryless Variance ("No Progress Bar")',
          explanation:
            'Running a solo miner for 10 years does not make the next block any more likely; expected time to solve is an average across an exponential distribution.'
        },
        {
          name: 'Full Solo Block Reward & Pool Fee',
          explanation:
            'Solo pools like Solo CKPool typically charge a 2% fee only if you actually solve a block, paying ~98% of the 3.125 BTC subsidy + transaction fees directly to your wallet.'
        }
      ],
      riskNote:
        'Solo mining with home devices (like Bitaxe Gamma at 1.2 TH/s) is a low-wattage educational lottery, not a reliable income stream. Most solo home miners never find a block in their lifetime.'
    },
    faqs: [
      {
        question: 'What are the odds of a Bitaxe Gamma (1.2 TH/s) hitting a Bitcoin block?',
        answer:
          'Against an 820 EH/s Bitcoin network, a 1.2 TH/s Bitaxe Gamma has roughly a 1 in 683 million chance per 10-minute block, about 1 in 4.75 million per day, and roughly 1 in 13,000 per year—for under $0.05/day in electricity.'
      },
      {
        question: 'Does solo mining earn more over time than pool mining?',
        answer:
          'Mathematically, expected earnings per TH/s are identical before fees. However, solo mining has extreme variance (0 BTC until you hit an entire 3.125 BTC block), whereas FPPS pool mining pays smooth, predictable daily fractions.'
      },
      {
        question: 'How much hashrate do I need to average 1 Bitcoin block per year?',
        answer:
          'At 820 EH/s network hashrate (~52,560 blocks/year), averaging 1 solo BTC block per year requires roughly 820,000,000 ÷ 52,560 ≈ 15.6 PH/s—equivalent to around 67 Antminer S21 Pro units running 24/7.'
      },
      {
        question: 'Can I solo mine Monero (XMR) or Kaspa (KAS) with better block odds?',
        answer:
          'Yes—because Monero (720 blocks/day) and Kaspa (~86,400 blocks/day) have smaller absolute network shares per rig and faster block times, an individual CPU or ASIC finds solo blocks much more frequently than on Bitcoin, though each individual block reward is proportionally smaller.'
      }
    ],
    relatedLinks: [
      { href: '/hardware/bitaxe-gamma', label: 'Bitaxe Gamma 601 Home Miner Specs', category: 'Hardware', meta: '1.2 TH/s · 18 W' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Pool Profitability', category: 'Calculator', meta: 'Steady FPPS yield' },
      { href: '/hardware/antminer-s21-xp', label: 'Antminer S21 XP (270 TH/s)', category: 'Hardware', meta: 'High-hashrate solo' },
      { href: '/calculators/monero-cpu-mining-calculator', label: 'Monero (XMR) RandomX CPU Calculator', category: 'Calculator', meta: 'P2Pool & solo CPU' },
      { href: '/calculators/kaspa-mining-calculator', label: 'Kaspa (KAS) Mining Calculator', category: 'Calculator', meta: 'kHeavyHash' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Converter (TH/s to EH/s)', category: 'Calculator', meta: 'Network share math' }
    ]
  }
];

export const CALCULATOR_BY_SLUG: Record<string, CalculatorPageConfig> = Object.fromEntries(
  CALCULATOR_PAGES.map((c) => [c.slug, c])
);
