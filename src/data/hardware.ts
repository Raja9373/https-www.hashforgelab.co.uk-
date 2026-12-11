import { FaqEntry, RelatedLink } from './calculators';

export type HardwareSlug =
  | 'antminer-s21-pro'
  | 'antminer-s21-xp'
  | 'antminer-l9'
  | 'whatsminer-m60s'
  | 'iceriver-ks5l'
  | 'bitaxe-gamma'
  | 'nvidia-rtx-4090'
  | 'amd-ryzen-9-7950x';

export interface HardwareBenchmarkConfig {
  slug: HardwareSlug;
  path: string;
  name: string;
  manufacturer: string;
  hardwareClass: 'ASIC Miner' | 'Home Open-Source ASIC' | 'Consumer GPU' | 'Desktop CPU';
  title: string;
  metaDescription: string;
  h1: string;
  directoryDescription: string;
  algorithm: string;
  primaryCoin: {
    symbol: string;
    name: string;
    defaultPriceUsd: number;
    baselineCoinsPerUnitPerDay: number;
    networkLabel: string;
    blockRewardLabel: string;
  };
  mergedCoin?: {
    symbol: string;
    name: string;
    defaultPriceUsd: number;
    baselineCoinsPerUnitPerDay: number;
  };
  hashrate: number;
  hashrateUnit: 'TH/s' | 'GH/s' | 'MH/s' | 'KH/s';
  powerWatts: number;
  efficiencyLabel: string;
  noiseLevel: string;
  cooling: string;
  voltage: string;
  releaseYear: string;
  defaultPoolFeePct: number;
  estimatedHardwarePriceUsd: number;
  overviewSummary: string;
  formulaBreakdown: {
    summary: string;
    equation: string;
    variables: Array<{ name: string; explanation: string }>;
    riskNote: string;
  };
  faqs: FaqEntry[];
  relatedLinks: RelatedLink[];
}

export const HARDWARE_BENCHMARKS: HardwareBenchmarkConfig[] = [
  {
    slug: 'antminer-s21-pro',
    path: '/hardware/antminer-s21-pro',
    name: 'Antminer S21 Pro',
    manufacturer: 'Bitmain',
    hardwareClass: 'ASIC Miner',
    title: 'Bitmain Antminer S21 Pro Profitability & Power Benchmark (234 TH/s, 3510W)',
    metaDescription:
      'Live client-side Antminer S21 Pro daily profit calculator (234 TH/s, 3,510 W, 15.0 J/TH). Compare net Bitcoin ROI across UK £0.24, US $0.12, EU €0.30, and $0.06 hosting.',
    h1: 'Bitmain Antminer S21 Pro Profitability & Benchmark',
    directoryDescription: '234 TH/s · 3,510 W · 15.0 J/TH flagship air-cooled SHA-256 Bitcoin miner.',
    algorithm: 'SHA-256',
    primaryCoin: {
      symbol: 'BTC',
      name: 'Bitcoin',
      defaultPriceUsd: 92000,
      baselineCoinsPerUnitPerDay: 0.0000005584,
      networkLabel: '820 EH/s (114.2 T Difficulty)',
      blockRewardLabel: '3.125 BTC + Fees'
    },
    hashrate: 234,
    hashrateUnit: 'TH/s',
    powerWatts: 3510,
    efficiencyLabel: '15.0 J/TH',
    noiseLevel: '75 dB',
    cooling: 'Dual Air-Cooled (4× 120mm high-RPM fans)',
    voltage: '220–277 V AC (20A C20/P13)',
    releaseYear: '2024',
    defaultPoolFeePct: 1.0,
    estimatedHardwarePriceUsd: 4200,
    overviewSummary:
      'The Bitmain Antminer S21 Pro is a widely deployed air-cooled SHA-256 ASIC delivering 234 TH/s at 15.0 J/TH efficiency. Its 3,510 W draw makes it a workhorse for commercial colocation facilities under $0.08/kWh.',
    formulaBreakdown: {
      summary:
        'Antminer S21 Pro daily net profit subtracts 84.24 kWh/day of continuous wall electricity from its proportional share of global SHA-256 Bitcoin block rewards.',
      equation:
        'Daily Net Profit = (234 TH/s × BTC/TH/day × BTC Price × (1 − Pool Fee)) − (3.51 kW × 24 h × Tariff)',
      variables: [
        { name: 'Rated Hashrate (234 TH/s)', explanation: 'Factory air-cooled output; aftermarket firmware can underclock to ~13.8 J/TH or overclock with upgraded airflow.' },
        { name: 'Power Draw (3,510 W / 84.24 kWh/day)', explanation: 'Requires a dedicated 220–240 V 20A circuit; never plug into standard 120 V household outlets.' },
        { name: 'Efficiency (15.0 J/TH)', explanation: 'Determines your exact electricity shut-off threshold during BTC price drawdowns or difficulty spikes.' },
        { name: 'Pool Fee & Regional Tariff', explanation: 'Switch between UK £0.24, US $0.12, EU €0.30, and $0.06 Hosting above to see exact regional net margins.' }
      ],
      riskNote:
        'Hardware market pricing, BTC difficulty (~114.2 T baseline), and spot prices fluctuate continuously. Always calculate hardware payback alongside hosting setup fees and realistic 97%–99% uptime.'
    },
    faqs: [
      {
        question: 'How many Watts does Antminer S21 Pro use?',
        answer:
          'The Bitmain Antminer S21 Pro consumes 3,510 Watts (±5%) at the wall under standard factory firmware, which equals 84.24 kWh per day or roughly 2,527 kWh per month of continuous operation.'
      },
      {
        question: 'Is the Antminer S21 Pro profitable at UK residential electricity rates?',
        answer:
          'At £0.24/kWh (~$0.305/kWh), the S21 Pro consumes roughly £20.22/day in electricity—exceeding typical daily BTC revenue. It is designed for commercial hosting under $0.08/kWh or off-grid renewable energy.'
      },
      {
        question: 'How loud is the Antminer S21 Pro for home use?',
        answer:
          'At roughly 75 dB, the S21 Pro sounds similar to a loud vacuum cleaner running nonstop. Deploying it indoors requires soundproof silencer boxes, dedicated ducted exhaust, or immersion cooling.'
      },
      {
        question: 'Antminer S21 Pro vs. Antminer S21 XP: which is better?',
        answer:
          'The S21 XP pushes 270 TH/s at 13.5 J/TH (10% more efficient than the S21 Pro’s 15.0 J/TH), making the XP stronger on $0.07–$0.09/kWh tariffs while the S21 Pro often offers a lower upfront cost per TH/s.'
      }
    ],
    relatedLinks: [
      { href: '/hardware/antminer-s21-xp', label: 'Antminer S21 XP (270 TH/s · 13.5 J/TH)', category: 'Hardware', meta: 'Flagship upgrade' },
      { href: '/hardware/whatsminer-m60s', label: 'WhatsMiner M60S (186 TH/s · 18.5 J/TH)', category: 'Hardware', meta: 'MicroBT rival' },
      { href: '/hardware/bitaxe-gamma', label: 'Bitaxe Gamma Home Miner (1.2 TH/s · 18 W)', category: 'Hardware', meta: 'Silent desktop BTC' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: 'Custom TH/s math' },
      { href: '/calculators/mining-electricity-cost', label: 'Mining Electricity & kWh Calculator', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/calculators/solo-mining-odds', label: 'Bitcoin Solo Mining Odds Calculator', category: 'Calculator', meta: 'Block probability' }
    ]
  },
  {
    slug: 'antminer-s21-xp',
    path: '/hardware/antminer-s21-xp',
    name: 'Antminer S21 XP',
    manufacturer: 'Bitmain',
    hardwareClass: 'ASIC Miner',
    title: 'Bitmain Antminer S21 XP Profitability & Benchmark (270 TH/s, 13.5 J/TH)',
    metaDescription:
      'Calculate Bitmain Antminer S21 XP daily Bitcoin profit (270 TH/s, 3,645 W, 13.5 J/TH) with UK £0.24, US $0.12, EU €0.30, and $0.06 hosting presets.',
    h1: 'Bitmain Antminer S21 XP Profitability & Benchmark',
    directoryDescription: '270 TH/s · 3,645 W · 13.5 J/TH ultra-efficient next-gen SHA-256 flagship.',
    algorithm: 'SHA-256',
    primaryCoin: {
      symbol: 'BTC',
      name: 'Bitcoin',
      defaultPriceUsd: 92000,
      baselineCoinsPerUnitPerDay: 0.0000005584,
      networkLabel: '820 EH/s (114.2 T Difficulty)',
      blockRewardLabel: '3.125 BTC + Fees'
    },
    hashrate: 270,
    hashrateUnit: 'TH/s',
    powerWatts: 3645,
    efficiencyLabel: '13.5 J/TH',
    noiseLevel: '76 dB',
    cooling: 'Air-Cooled (4× high-static-pressure fans)',
    voltage: '220–277 V AC (20A)',
    releaseYear: '2024–2025',
    defaultPoolFeePct: 1.0,
    estimatedHardwarePriceUsd: 6100,
    overviewSummary:
      'Delivering 270 TH/s at an industry-leading 13.5 J/TH air-cooled efficiency, the Antminer S21 XP maximizes revenue per kilowatt and offers the widest margin of safety through future Bitcoin difficulty increases.',
    formulaBreakdown: {
      summary:
        'At 13.5 J/TH, the Antminer S21 XP converts each kilowatt-hour into more SHA-256 hashes than older generation hardware, raising your break-even electricity threshold.',
      equation:
        'Daily Net Profit = (270 TH/s × BTC/TH/day × BTC Price × (1 − Pool Fee)) − (3.645 kW × 24 h × Tariff)',
      variables: [
        { name: 'Hashrate (270 TH/s)', explanation: 'Generates roughly 15.4% more daily BTC than the 234 TH/s Antminer S21 Pro.' },
        { name: 'Power Draw (3,645 W / 87.48 kWh/day)', explanation: 'Consumes ~2,624 kWh per month on a dedicated 240 V circuit.' },
        { name: 'Efficiency (13.5 J/TH)', explanation: 'Among the most resilient air-cooled ASICs for post-2024 halving economics.' },
        { name: 'Hosting vs. Residential Power', explanation: 'Break-even occurs significantly higher than 18–20 J/TH rigs, though $0.06/kWh hosting still dominates residential bills.' }
      ],
      riskNote:
        'Higher efficiency units carry a higher upfront capital cost ($/TH). Always compare total payback months against lower-capex alternatives like the S21 Pro or WhatsMiner M60S.'
    },
    faqs: [
      {
        question: 'How much Bitcoin does an Antminer S21 XP mine per day?',
        answer:
          'At a baseline 820 EH/s network hashrate, 270 TH/s yields approximately 0.000150 BTC per day (before 1% pool fee)—adjusting dynamically whenever Bitcoin difficulty changes.'
      },
      {
        question: 'How many Watts does the Antminer S21 XP draw?',
        answer:
          'The air-cooled Antminer S21 XP draws 3,645 Watts continuously (87.48 kWh per day), achieving 13.5 J/TH efficiency.'
      },
      {
        question: 'What is the break-even electricity cost for the Antminer S21 XP?',
        answer:
          'You can view the live break-even $/kWh in the calculator panel above—typically around $0.14–$0.16/kWh at $92k BTC and 820 EH/s, meaning $0.06/kWh hosting yields strong daily cash flow.'
      },
      {
        question: 'Can I run an Antminer S21 XP on standard UK or US home wiring?',
        answer:
          'No on US 120V circuits (it requires 220–240V 20A wiring). In the UK, 3,645 W exceeds a standard 13A domestic plug (~2,990 W max) and requires a dedicated hardwired 20A/32A spur installed by an electrician.'
      }
    ],
    relatedLinks: [
      { href: '/hardware/antminer-s21-pro', label: 'Antminer S21 Pro (234 TH/s · 15.0 J/TH)', category: 'Hardware', meta: 'Lower-capex sibling' },
      { href: '/hardware/whatsminer-m60s', label: 'WhatsMiner M60S (186 TH/s)', category: 'Hardware', meta: 'MicroBT SHA-256' },
      { href: '/hardware/antminer-l9', label: 'Antminer L9 (16 GH/s Scrypt)', category: 'Hardware', meta: 'LTC + DOGE merge' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: '2026 difficulty' },
      { href: '/calculators/mining-electricity-cost', label: 'Mining Electricity & Break-Even kWh', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Converter (TH/s to EH/s)', category: 'Calculator', meta: 'SI unit tool' }
    ]
  },
  {
    slug: 'antminer-l9',
    path: '/hardware/antminer-l9',
    name: 'Antminer L9',
    manufacturer: 'Bitmain',
    hardwareClass: 'ASIC Miner',
    title: 'Bitmain Antminer L9 Profitability Calculator (16 GH/s LTC & DOGE Scrypt)',
    metaDescription:
      'Calculate Bitmain Antminer L9 daily merged-mining profit for Litecoin (LTC) and Dogecoin (DOGE) at 16 GH/s and 3,360 W across UK, US, EU, and hosting power rates.',
    h1: 'Bitmain Antminer L9 Profitability & Benchmark',
    directoryDescription: '16 GH/s · 3,360 W · 210 J/GH flagship Scrypt miner for LTC + DOGE AuxPoW.',
    algorithm: 'Scrypt (LTC + DOGE)',
    primaryCoin: {
      symbol: 'LTC',
      name: 'Litecoin',
      defaultPriceUsd: 95,
      baselineCoinsPerUnitPerDay: 0.001714,
      networkLabel: '2.10 PH/s Scrypt',
      blockRewardLabel: '6.25 LTC + 10,000 DOGE'
    },
    mergedCoin: {
      symbol: 'DOGE',
      name: 'Dogecoin',
      defaultPriceUsd: 0.24,
      baselineCoinsPerUnitPerDay: 6.857
    },
    hashrate: 16,
    hashrateUnit: 'GH/s',
    powerWatts: 3360,
    efficiencyLabel: '210 J/GH (0.21 J/MH)',
    noiseLevel: '75 dB',
    cooling: 'Dual-stage Air-Cooled (4× fans)',
    voltage: '220–277 V AC (20A)',
    releaseYear: '2024–2025',
    defaultPoolFeePct: 1.5,
    estimatedHardwarePriceUsd: 7800,
    overviewSummary:
      'The Bitmain Antminer L9 is the flagship Scrypt ASIC capable of 16 GH/s at 3,360 W—nearly doubling the efficiency of the previous-generation Antminer L7 while merge-mining Litecoin and Dogecoin simultaneously.',
    formulaBreakdown: {
      summary:
        'The Antminer L9 earns both Litecoin (LTC) and Dogecoin (DOGE) simultaneously on every valid Scrypt share, with DOGE providing the majority of gross daily USD income.',
      equation:
        'Daily Net Profit = [(16 GH/s × LTC/GH/day × LTC$) + (16 GH/s × DOGE/GH/day × DOGE$)] × (1 − Fee) − (3.36 kW × 24 h × Tariff)',
      variables: [
        { name: 'Scrypt Hashrate (16 GH/s)', explanation: 'Equivalent to 16,000 MH/s, roughly 1.7× the output of a 9.5 GH/s Antminer L7 at similar wattage.' },
        { name: 'Dual Coin Rewards (LTC + DOGE)', explanation: 'AuxPoW pools credit both LTC and DOGE automatically with zero extra power consumption.' },
        { name: 'Power Consumption (3,360 W)', explanation: 'Consumes 80.64 kWh/day (~2,419 kWh/month), requiring a 220–240 V circuit.' },
        { name: 'High Break-Even Cushion', explanation: 'Strong DOGE pricing can make the L9 one of the few ASICs capable of positive margins even at $0.12/kWh US tariffs.' }
      ],
      riskNote:
        'Scrypt profitability relies heavily on Dogecoin spot price and ongoing global Scrypt hashrate expansion as L9 shipments come online.'
    },
    faqs: [
      {
        question: 'How much Dogecoin and Litecoin does an Antminer L9 mine per day?',
        answer:
          'At a 2.1 PH/s Scrypt network baseline, a 16 GH/s Antminer L9 mines roughly 0.027 LTC and ~109.7 DOGE per day before pool fees.'
      },
      {
        question: 'How many Watts does the Antminer L9 use?',
        answer:
          'The 16 GH/s Antminer L9 uses 3,360 Watts (210 J/GH), consuming 80.64 kWh per 24-hour day.'
      },
      {
        question: 'Is Antminer L9 more profitable than Antminer S21 Pro?',
        answer:
          'During strong Dogecoin market cycles, the Antminer L9 frequently generates higher daily gross USD revenue than the S21 Pro, though it also carries a higher upfront hardware price and greater altcoin volatility.'
      },
      {
        question: 'Can Antminer L9 mine Bells (BEL) or Pepecoin alongside LTC and DOGE?',
        answer:
          'Yes, several major Scrypt pools support multi-chain AuxPoW merge mining, adding small auxiliary Scrypt coin rewards on top of primary LTC and DOGE payouts.'
      }
    ],
    relatedLinks: [
      { href: '/calculators/litecoin-dogecoin-merge-mining', label: 'LTC & DOGE Scrypt Merge Calculator', category: 'Calculator', meta: 'Custom GH/s math' },
      { href: '/hardware/antminer-s21-pro', label: 'Antminer S21 Pro (234 TH/s BTC)', category: 'Hardware', meta: 'SHA-256 comparison' },
      { href: '/hardware/antminer-s21-xp', label: 'Antminer S21 XP (270 TH/s BTC)', category: 'Hardware', meta: '13.5 J/TH flagship' },
      { href: '/hardware/iceriver-ks5l', label: 'IceRiver KS5L (12 TH/s Kaspa)', category: 'Hardware', meta: 'kHeavyHash rival' },
      { href: '/calculators/mining-electricity-cost', label: 'Electricity Cost & kWh Calculator', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Converter (MH/s to PH/s)', category: 'Calculator', meta: 'Unit calculator' }
    ]
  },
  {
    slug: 'whatsminer-m60s',
    path: '/hardware/whatsminer-m60s',
    name: 'WhatsMiner M60S',
    manufacturer: 'MicroBT',
    hardwareClass: 'ASIC Miner',
    title: 'MicroBT WhatsMiner M60S Profitability & Benchmark (186 TH/s, 3441W)',
    metaDescription:
      'Analyze MicroBT WhatsMiner M60S Bitcoin mining profitability (186 TH/s, 3,441 W, 18.5 J/TH) with editable UK, US, EU, and $0.06 hosting electricity presets.',
    h1: 'MicroBT WhatsMiner M60S Profitability & Benchmark',
    directoryDescription: '186 TH/s · 3,441 W · 18.5 J/TH rugged industrial SHA-256 Bitcoin ASIC.',
    algorithm: 'SHA-256',
    primaryCoin: {
      symbol: 'BTC',
      name: 'Bitcoin',
      defaultPriceUsd: 92000,
      baselineCoinsPerUnitPerDay: 0.0000005584,
      networkLabel: '820 EH/s (114.2 T Difficulty)',
      blockRewardLabel: '3.125 BTC + Fees'
    },
    hashrate: 186,
    hashrateUnit: 'TH/s',
    powerWatts: 3441,
    efficiencyLabel: '18.5 J/TH',
    noiseLevel: '75 dB',
    cooling: 'Industrial Air-Cooled (High-temp chassis)',
    voltage: '220–240 V AC (20A)',
    releaseYear: '2024',
    defaultPoolFeePct: 1.0,
    estimatedHardwarePriceUsd: 2900,
    overviewSummary:
      'MicroBT’s WhatsMiner M60S is prized by colocation operators for rugged thermal durability and low failure rates, delivering 186 TH/s at 18.5 J/TH with strong hot-climate stability.',
    formulaBreakdown: {
      summary:
        'WhatsMiner M60S economics balance lower upfront acquisition cost per unit against its 18.5 J/TH efficiency—making sub-$0.07/kWh electricity essential for reliable cash flow.',
      equation:
        'Daily Net Profit = (186 TH/s × BTC/TH/day × BTC Price × (1 − Pool Fee)) − (3.441 kW × 24 h × Tariff)',
      variables: [
        { name: 'Hashrate (186 TH/s)', explanation: 'Consistent SHA-256 output engineered for high ambient temperature facilities.' },
        { name: 'Power Draw (3,441 W / 82.58 kWh/day)', explanation: 'Integrated high-reliability PSU draws ~2,478 kWh per month.' },
        { name: 'Efficiency (18.5 J/TH)', explanation: 'Slightly higher J/TH than S21 Pro (15.0 J/TH), so electricity rate sensitivity is higher.' },
        { name: 'Capex Advantage', explanation: 'Lower hardware price per TH/s can yield competitive payback times on $0.04–$0.06/kWh power.' }
      ],
      riskNote:
        'At 18.5 J/TH, the WhatsMiner M60S is best suited for sub-$0.07/kWh industrial hosting rather than residential UK, US, or EU utility tariffs.'
    },
    faqs: [
      {
        question: 'How many Watts does the WhatsMiner M60S consume?',
        answer:
          'The 186 TH/s WhatsMiner M60S consumes approximately 3,441 Watts at the wall (18.5 J/TH), totaling 82.58 kWh per day.'
      },
      {
        question: 'Why do mining farms choose WhatsMiner M60S over Antminer S21?',
        answer:
          'Operators value MicroBT’s single-chassis build quality, integrated power supply reliability, and strong tolerance for high ambient temperatures—often at a lower purchase cost per unit.'
      },
      {
        question: 'Is the WhatsMiner M60S profitable at $0.12/kWh?',
        answer:
          'At 2026 baseline network difficulty (~820 EH/s) and $92k BTC, $0.12/kWh electricity is right near or above break-even for an 18.5 J/TH unit. Hosting at $0.06/kWh keeps the M60S firmly profitable.'
      },
      {
        question: 'What power cord does the WhatsMiner M60S require?',
        answer:
          'The M60S uses a heavy-duty 220–240 V P13/C19 power interface designed for dedicated 20A circuits or 3-phase data-center PDUs.'
      }
    ],
    relatedLinks: [
      { href: '/hardware/antminer-s21-pro', label: 'Antminer S21 Pro (234 TH/s · 15.0 J/TH)', category: 'Hardware', meta: 'Direct competitor' },
      { href: '/hardware/antminer-s21-xp', label: 'Antminer S21 XP (270 TH/s · 13.5 J/TH)', category: 'Hardware', meta: 'Higher efficiency' },
      { href: '/hardware/bitaxe-gamma', label: 'Bitaxe Gamma Home Miner (1.2 TH/s)', category: 'Hardware', meta: 'Desktop 18 W' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: '2026 SHA-256' },
      { href: '/calculators/mining-electricity-cost', label: 'Electricity Cost & Break-Even kWh', category: 'Calculator', meta: 'Tariff breakdown' },
      { href: '/calculators/solo-mining-odds', label: 'Bitcoin Solo Mining Odds Calculator', category: 'Calculator', meta: 'Block probability' }
    ]
  },
  {
    slug: 'iceriver-ks5l',
    path: '/hardware/iceriver-ks5l',
    name: 'IceRiver KS5L',
    manufacturer: 'IceRiver',
    hardwareClass: 'ASIC Miner',
    title: 'IceRiver KS5L Profitability & Power Benchmark (12 TH/s Kaspa kHeavyHash)',
    metaDescription:
      'Calculate IceRiver KS5L daily Kaspa (KAS) mining profit at 12 TH/s and 3,400 W with editable UK £0.24, US $0.12, EU €0.30, and $0.06 hosting rates.',
    h1: 'IceRiver KS5L Profitability & Kaspa Benchmark',
    directoryDescription: '12 TH/s · 3,400 W · 283 J/TH dedicated kHeavyHash ASIC for Kaspa (KAS).',
    algorithm: 'kHeavyHash',
    primaryCoin: {
      symbol: 'KAS',
      name: 'Kaspa',
      defaultPriceUsd: 0.14,
      baselineCoinsPerUnitPerDay: 3.8016,
      networkLabel: '1.25 EH/s kHeavyHash',
      blockRewardLabel: '~55 KAS/sec chromatic'
    },
    hashrate: 12,
    hashrateUnit: 'TH/s',
    powerWatts: 3400,
    efficiencyLabel: '283.3 J/TH',
    noiseLevel: '75 dB',
    cooling: 'Dual-Fan Air-Cooled Chassis',
    voltage: '200–240 V AC (20A)',
    releaseYear: '2024',
    defaultPoolFeePct: 1.0,
    estimatedHardwarePriceUsd: 1650,
    overviewSummary:
      'The IceRiver KS5L is a purpose-built kHeavyHash ASIC delivering 12 TH/s at 3,400 W for Kaspa (KAS). Its single-algorithm focus means profitability tracks KAS price and monthly chromatic emission reductions closely.',
    formulaBreakdown: {
      summary:
        'IceRiver KS5L daily net profit calculates your 12 TH/s share of daily Kaspa chromatic emissions minus 81.6 kWh/day of electricity consumption.',
      equation:
        'Daily Net Profit = (12 TH/s × KAS/TH/day × KAS Price × (1 − Pool Fee)) − (3.40 kW × 24 h × Tariff)',
      variables: [
        { name: 'kHeavyHash Output (12 TH/s)', explanation: 'Dedicated ASIC silicon engineered solely for Kaspa and compatible kHeavyHash coins.' },
        { name: 'Power Draw (3,400 W / 81.6 kWh/day)', explanation: 'Runs ~2,448 kWh/month; requires cheap sub-$0.07/kWh electricity to remain competitive.' },
        { name: 'Chromatic Emission Decay', explanation: 'Kaspa reduces issuance slightly each month, steadily lowering KAS earned per TH/s.' },
        { name: 'Pool Latency & Stale Rate', explanation: 'Use a nearby stratum node to keep stale shares below 1% on Kaspa’s fast BlockDAG.' }
      ],
      riskNote:
        'Single-algorithm altcoin ASICs carry high resale depreciation risk if network hashrate jumps faster than coin price. Always test downside KAS price scenarios before buying hardware.'
    },
    faqs: [
      {
        question: 'How many Watts does the IceRiver KS5L use?',
        answer:
          'The IceRiver KS5L consumes 3,400 Watts (±10%), equating to 81.6 kWh per day and an energy efficiency of 283.3 J/TH.'
      },
      {
        question: 'Can the IceRiver KS5L mine Bitcoin or Dogecoin?',
        answer:
          'No. The KS5L uses kHeavyHash ASIC chips and can only mine Kaspa (KAS) or other kHeavyHash-compatible networks—not SHA-256 (Bitcoin) or Scrypt (Litecoin/Dogecoin).'
      },
      {
        question: 'Is the IceRiver KS5L profitable at $0.12/kWh US electricity?',
        answer:
          'At 2026 baseline 1.25 EH/s network hashrate and $0.14 KAS, $0.12/kWh power (~$9.79/day) exceeds baseline gross revenue, meaning the KS5L generally requires sub-$0.06/kWh power or higher KAS spot prices.'
      },
      {
        question: 'What voltage does the IceRiver KS5L need?',
        answer:
          'It requires 200–240 V AC power on a 20A circuit with proper intake filtration and exhaust ducting for its 75 dB airflow.'
      }
    ],
    relatedLinks: [
      { href: '/calculators/kaspa-mining-calculator', label: 'Kaspa (KAS) Mining Calculator', category: 'Calculator', meta: 'Custom kHeavyHash' },
      { href: '/hardware/antminer-l9', label: 'Antminer L9 (16 GH/s LTC + DOGE)', category: 'Hardware', meta: 'Scrypt alternative' },
      { href: '/hardware/antminer-s21-pro', label: 'Antminer S21 Pro (234 TH/s BTC)', category: 'Hardware', meta: 'SHA-256 benchmark' },
      { href: '/calculators/mining-electricity-cost', label: 'Electricity Cost & kWh Calculator', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Converter (TH/s to EH/s)', category: 'Calculator', meta: 'Exact metric units' },
      { href: '/calculators/solo-mining-odds', label: 'Solo Mining Block Odds Calculator', category: 'Calculator', meta: 'Kaspa solo odds' }
    ]
  },
  {
    slug: 'bitaxe-gamma',
    path: '/hardware/bitaxe-gamma',
    name: 'Bitaxe Gamma 601',
    manufacturer: 'Open-Source Hardware (BM1370)',
    hardwareClass: 'Home Open-Source ASIC',
    title: 'Bitaxe Gamma Home Bitcoin Miner Benchmark, Watts & Solo Odds (1.2 TH/s, 18W)',
    metaDescription:
      'Benchmark the open-source Bitaxe Gamma 601 home Bitcoin miner (1.2 TH/s, 18 W, 15 J/TH). Calculate UK/US/EU electricity cost (~£0.10/day) and solo BTC block odds.',
    h1: 'Bitaxe Gamma Home Bitcoin Miner Benchmark & Profit',
    directoryDescription: '1.2 TH/s · 18 W · 15.0 J/TH silent open-source desktop SHA-256 solo miner.',
    algorithm: 'SHA-256 (BM1370)',
    primaryCoin: {
      symbol: 'BTC',
      name: 'Bitcoin',
      defaultPriceUsd: 92000,
      baselineCoinsPerUnitPerDay: 0.0000005584,
      networkLabel: '820 EH/s (114.2 T Difficulty)',
      blockRewardLabel: '3.125 BTC Solo Subsidy'
    },
    hashrate: 1.2,
    hashrateUnit: 'TH/s',
    powerWatts: 18,
    efficiencyLabel: '15.0 J/TH',
    noiseLevel: '32 dB (Whisper Quiet)',
    cooling: '40mm Noctua / 5V Quiet Fan + Aluminum Heatsink',
    voltage: '5 V DC Barrel Jack (3.6A–5A PSU)',
    releaseYear: '2024–2025',
    defaultPoolFeePct: 2.0,
    estimatedHardwarePriceUsd: 135,
    overviewSummary:
      'Built around a single Bitmain BM1370 ASIC chip (the same silicon inside the S21 Pro), the open-source Bitaxe Gamma delivers 1.2 TH/s at just 18 Watts and ~32 dB—making it the most popular home Bitcoin solo/lottery miner worldwide.',
    formulaBreakdown: {
      summary:
        'Although a Bitaxe Gamma uses only ~0.43 kWh per day (pennies on any tariff), its primary appeal is low-cost decentralized solo lottery mining for a full 3.125 BTC block rather than steady pool profit.',
      equation:
        'Daily Power Cost = (18 W ÷ 1,000) × 24 h × Tariff (~0.432 kWh/day) | Solo Annual Odds ≈ 1 − e^(−[1.2 TH/s ÷ Network TH/s × 52,560])',
      variables: [
        { name: 'Single BM1370 Chip (1.2 TH/s)', explanation: 'Achieves flagship ~15 J/TH efficiency in a palm-sized open-source PCB running AxeOS over Wi-Fi.' },
        { name: 'Ultra-Low Power (18 W / 0.432 kWh/day)', explanation: 'Costs roughly £0.10/day in the UK (£3.11/month) or ~$0.05/day in the US—less than a nightlight.' },
        { name: 'Whisper-Quiet 32 dB Operation', explanation: 'Safe for a bedroom desk, home office, or classroom demonstration with standard 5V DC power.' },
        { name: 'Solo Lottery vs. Pool Mining', explanation: 'Pool mining pays ~$0.06/day; solo mining pays $0 unless you hit the ~1-in-13,000 annual jackpot worth 3.125 BTC.' }
      ],
      riskNote:
        'The Bitaxe Gamma is an educational open-source decentralization device and solo lottery miner. Never purchase one expecting guaranteed monthly ROI on residential electricity.'
    },
    faqs: [
      {
        question: 'How much electricity does a Bitaxe Gamma cost to run in the UK?',
        answer:
          'At 18 Watts continuous draw (0.432 kWh per day), a Bitaxe Gamma costs roughly £0.10 per day—or about £3.11 per month—at the UK £0.24/kWh electricity rate.'
      },
      {
        question: 'Has a Bitaxe ever found a real Bitcoin solo block?',
        answer:
          'Yes! Multiple solo home miners running Bitaxe and other compact single-chip SHA-256 miners have famously solved full Bitcoin blocks on Solo CKPool, collecting over 3.125 BTC—though the individual odds remain lottery-level.'
      },
      {
        question: 'Should I run my Bitaxe Gamma on a solo pool or a standard pool?',
        answer:
          'Most owners point their Bitaxe Gamma at a solo pool (or their own Bitcoin Core + Public Pool node) because standard pool payouts are only a few cents per day, whereas solo mining gives a real shot at a full block reward.'
      },
      {
        question: 'What ASIC chip is inside the Bitaxe Gamma 601?',
        answer:
          'The Bitaxe Gamma 601 uses a single Bitmain BM1370 SHA-256 ASIC chip—the same 15 J/TH silicon architecture used in the 234 TH/s Antminer S21 Pro.'
      }
    ],
    relatedLinks: [
      { href: '/calculators/solo-mining-odds', label: 'Bitcoin Solo Mining Block Odds Calculator', category: 'Calculator', meta: 'Check 1.2 TH/s odds' },
      { href: '/hardware/antminer-s21-pro', label: 'Antminer S21 Pro (Same BM1370 Silicon)', category: 'Hardware', meta: '234 TH/s · 3,510 W' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: 'Pool yield math' },
      { href: '/calculators/mining-electricity-cost', label: 'Home Mining Electricity Cost Calculator', category: 'Calculator', meta: 'UK £0.24 preset' },
      { href: '/hardware/amd-ryzen-9-7950x', label: 'AMD Ryzen 9 7950X Home CPU Miner', category: 'Hardware', meta: 'RandomX · 145 W' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Converter (TH/s to EH/s)', category: 'Calculator', meta: 'Compare network share' }
    ]
  },
  {
    slug: 'nvidia-rtx-4090',
    path: '/hardware/nvidia-rtx-4090',
    name: 'NVIDIA GeForce RTX 4090',
    manufacturer: 'NVIDIA',
    hardwareClass: 'Consumer GPU',
    title: 'NVIDIA RTX 4090 Crypto Mining Profitability & Power Benchmark (2026)',
    metaDescription:
      'Calculate NVIDIA RTX 4090 GPU crypto mining daily revenue, 300W power-limited electricity cost, and net profit across UK £0.24, US $0.12, EU €0.30, and $0.06 hosting.',
    h1: 'NVIDIA GeForce RTX 4090 Mining Profitability & Benchmark',
    directoryDescription: '65 MH/s KawPow · 300 W efficiency-tuned consumer flagship GPU benchmark.',
    algorithm: 'KawPow / GPU Multi-Algo (RVN baseline)',
    primaryCoin: {
      symbol: 'RVN',
      name: 'Ravencoin (KawPow)',
      defaultPriceUsd: 0.024,
      baselineCoinsPerUnitPerDay: 0.48,
      networkLabel: '5.2 TH/s KawPow',
      blockRewardLabel: '2,500 RVN / min'
    },
    hashrate: 65,
    hashrateUnit: 'MH/s',
    powerWatts: 300,
    efficiencyLabel: '0.217 MH/W (Tuned 300W)',
    noiseLevel: '38–48 dB (Open Frame)',
    cooling: 'Triple-Fan Vapor Chamber',
    voltage: '12VHPWR PCIe 5.0 (ATX PSU)',
    releaseYear: '2022–2026 Flagship',
    defaultPoolFeePct: 1.0,
    estimatedHardwarePriceUsd: 1850,
    overviewSummary:
      'Following Ethereum’s transition to Proof-of-Stake, the NVIDIA RTX 4090 remains the highest-throughput consumer GPU for memory-hard altcoin algorithms like KawPow (Ravencoin), Autolykos2 (Ergo), and AI compute workloads.',
    formulaBreakdown: {
      summary:
        'Post-Merge GPU mining profitability compares memory-hard KawPow/altcoin yields against efficiency-tuned GPU wall power (typically power-limited to 300 W rather than stock 450 W TDP).',
      equation:
        'Daily Net Profit = (65 MH/s × RVN/MH/day × RVN Price × (1 − Pool Fee)) − (0.30 kW × 24 h × Tariff)',
      variables: [
        { name: 'KawPow Hashrate (65 MH/s Tuned)', explanation: 'Achieved with locked core clock and memory optimization while capping board power near 300 W.' },
        { name: 'Tuned Power Draw (300 W / 7.2 kWh/day)', explanation: 'Running stock 450 W wastes 50% more electricity for minimal extra hashrate; include ~50 W idle PC draw for single-GPU rigs.' },
        { name: 'Post-Merge GPU Reality', explanation: 'Traditional PoW GPU coins yield low daily USD per card; many RTX 4090 owners compare PoW mining against AI inference/rendering marketplaces.' },
        { name: 'Regional Electricity Impact', explanation: 'At £0.24/kWh UK or €0.30/kWh EU, 7.2 kWh/day costs ~$2.20–$2.33/day, exceeding standard GPU PoW revenue.' }
      ],
      riskNote:
        'Since Ethereum moved to Proof-of-Stake in 2022, consumer GPU Proof-of-Work mining generally operates at negative or near-zero profit on residential electricity. Never buy GPUs solely for PoW coin mining.'
    },
    faqs: [
      {
        question: 'Is mining crypto with an NVIDIA RTX 4090 profitable in 2026?',
        answer:
          'On residential power (£0.24/kWh UK, $0.12/kWh US, €0.30/kWh EU), traditional Proof-of-Work GPU mining on an RTX 4090 typically runs at a net loss after electricity. Only free surplus solar or specialized AI GPU compute rental generates meaningful returns.'
      },
      {
        question: 'Can an RTX 4090 mine Ethereum or Bitcoin?',
        answer:
          'No. Ethereum switched to Proof-of-Stake in 2022 and can no longer be mined with GPUs, while Bitcoin requires SHA-256 ASICs. RTX 4090 GPUs mine GPU-friendly PoW coins like Ravencoin (KawPow), Ergo, or Flux.'
      },
      {
        question: 'How many Watts does an RTX 4090 use while mining?',
        answer:
          'Although stock gaming TDP is 450 W, efficiency-tuned miners power-limit the RTX 4090 to 270–310 W (7.2 kWh/day at 300 W) to maximize MH/s per Watt and keep GDDR6X temperatures cool.'
      },
      {
        question: 'How does RTX 4090 compare to AMD Ryzen 9 7950X for home mining?',
        answer:
          'The RTX 4090 excels at GPU memory-hard algorithms (KawPow/Autolykos2) at ~300 W, whereas the Ryzen 9 7950X excels at CPU-only Monero RandomX at ~145 W—cutting daily electricity usage in half.'
      }
    ],
    relatedLinks: [
      { href: '/hardware/amd-ryzen-9-7950x', label: 'AMD Ryzen 9 7950X CPU Benchmark', category: 'Hardware', meta: '21.5 KH/s · 145 W' },
      { href: '/hardware/bitaxe-gamma', label: 'Bitaxe Gamma Home BTC Miner (18 W)', category: 'Hardware', meta: 'Low-power alternative' },
      { href: '/calculators/mining-electricity-cost', label: 'Electricity Cost & Break-Even kWh', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/calculators/monero-cpu-mining-calculator', label: 'Monero (XMR) CPU Mining Calculator', category: 'Calculator', meta: 'RandomX CPU yield' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Converter (MH/s to TH/s)', category: 'Calculator', meta: 'Unit calculator' },
      { href: '/calculators/bitcoin-mining-profitability', label: 'Bitcoin (BTC) Profitability Calculator', category: 'Calculator', meta: 'Compare with ASICs' }
    ]
  },
  {
    slug: 'amd-ryzen-9-7950x',
    path: '/hardware/amd-ryzen-9-7950x',
    name: 'AMD Ryzen 9 7950X',
    manufacturer: 'AMD',
    hardwareClass: 'Desktop CPU',
    title: 'AMD Ryzen 9 7950X Monero (XMR) RandomX Benchmark & Profit (21.5 KH/s)',
    metaDescription:
      'Benchmark AMD Ryzen 9 7950X Monero (XMR) RandomX CPU mining profitability (21.5 KH/s, 145 W tuned) across UK £0.24, US $0.12, EU €0.30, and $0.06 power rates.',
    h1: 'AMD Ryzen 9 7950X Monero (XMR) CPU Mining Benchmark',
    directoryDescription: '21.5 KH/s · 145 W eco-tuned · 64 MB L3 cache flagship RandomX CPU miner.',
    algorithm: 'RandomX (Monero XMR)',
    primaryCoin: {
      symbol: 'XMR',
      name: 'Monero',
      defaultPriceUsd: 185,
      baselineCoinsPerUnitPerDay: 0.00013935,
      networkLabel: '3.10 GH/s RandomX',
      blockRewardLabel: '0.60 XMR Tail Emission'
    },
    hashrate: 21.5,
    hashrateUnit: 'KH/s',
    powerWatts: 145,
    efficiencyLabel: '148 H/W (Eco-Tuned)',
    noiseLevel: '30–40 dB (240mm AIO / Tower Air)',
    cooling: 'AM5 Dual-Tower Air or 280mm Liquid Cooler',
    voltage: 'AM5 Desktop PSU (105W Eco / 145W Wall)',
    releaseYear: '2022–2026 AM5',
    defaultPoolFeePct: 0.5,
    estimatedHardwarePriceUsd: 520,
    overviewSummary:
      'Equipped with 16 Zen 4 cores, 32 threads, and 64 MB of L3 cache (matching RandomX’s exact 2 MB/thread requirement), the AMD Ryzen 9 7950X is the premier consumer desktop CPU for Monero (XMR) mining.',
    formulaBreakdown: {
      summary:
        'Ryzen 9 7950X profitability pairs 21.5 KH/s of RandomX throughput against eco-tuned full-system wall power (~145 W) and Monero’s permanent 0.60 XMR block reward.',
      equation:
        'Daily Net Profit = (21.5 KH/s × XMR/KH/day × XMR Price × (1 − Pool Fee)) − (0.145 kW × 24 h × Tariff)',
      variables: [
        { name: 'RandomX Hashrate (21.5 KH/s)', explanation: 'Achieved with DDR5-6000 low-latency RAM, Huge Pages enabled, and all 32 threads active.' },
        { name: 'Full-System Wall Power (145 W / 3.48 kWh/day)', explanation: 'Using AMD 105W Eco Mode drops full wall power from ~230 W down to ~145 W while keeping >93% of peak KH/s.' },
        { name: '64 MB L3 Cache Sweet Spot', explanation: '32 threads × 2 MB RandomX scratchpad = 64 MB exact L3 cache fit with zero main-RAM bottleneck.' },
        { name: '0% Fee P2Pool Option', explanation: 'Setting pool fee to 0% models decentralized Monero P2Pool mining directly to your wallet.' }
      ],
      riskNote:
        'CPU mining earns modest daily amounts (~$0.50–$0.60 gross/day). Only run continuous CPU mining if you have low-cost electricity, surplus solar, or want to support Monero decentralization.'
    },
    faqs: [
      {
        question: 'What is the Monero RandomX hashrate of an AMD Ryzen 9 7950X?',
        answer:
          'An efficiency-tuned AMD Ryzen 9 7950X with DDR5-6000 RAM and Huge Pages enabled delivers 20.5 to 22.5 KH/s (baseline 21.5 KH/s) on Monero’s RandomX algorithm.'
      },
      {
        question: 'How many Watts does a Ryzen 9 7950X use when mining Monero?',
        answer:
          'At stock 170W TDP the full PC draws ~230 W from the wall. Enabling AMD 105W Eco Mode with Curve Optimizer lowers full wall draw to ~145 W (3.48 kWh/day) for far higher KH/s per Watt.'
      },
      {
        question: 'Why does the Ryzen 9 7950X beat Intel CPUs at Monero mining?',
        answer:
          'Monero’s RandomX needs 2 MB of L3 cache per mining thread. The Ryzen 9 7950X has 64 MB of L3 cache across 32 threads—allowing every single thread to run at full speed inside L3 cache.'
      },
      {
        question: 'Can I mine Monero profitably on a Ryzen 9 7950X in the UK?',
        answer:
          'At £0.24/kWh UK power, 3.48 kWh/day costs ~£0.84/day (~$1.06), which is higher than the ~$0.55 daily XMR revenue. Profitability turns positive below roughly $0.15/kWh or on surplus home solar.'
      }
    ],
    relatedLinks: [
      { href: '/calculators/monero-cpu-mining-calculator', label: 'Monero (XMR) CPU Mining Calculator', category: 'Calculator', meta: 'Custom KH/s math' },
      { href: '/hardware/nvidia-rtx-4090', label: 'NVIDIA RTX 4090 GPU Benchmark', category: 'Hardware', meta: '300 W KawPow GPU' },
      { href: '/hardware/bitaxe-gamma', label: 'Bitaxe Gamma Home BTC Miner (18 W)', category: 'Hardware', meta: 'Desktop solo BTC' },
      { href: '/calculators/mining-electricity-cost', label: 'Mining Electricity & kWh Calculator', category: 'Calculator', meta: 'UK, US & EU rates' },
      { href: '/calculators/solo-mining-odds', label: 'Solo Mining Block Odds Calculator', category: 'Calculator', meta: 'XMR & BTC odds' },
      { href: '/calculators/hashrate-converter', label: 'Hashrate Converter (KH/s to EH/s)', category: 'Calculator', meta: 'Unit calculator' }
    ]
  }
];

export const HARDWARE_BY_SLUG: Record<string, HardwareBenchmarkConfig> = Object.fromEntries(
  HARDWARE_BENCHMARKS.map((h) => [h.slug, h])
);
