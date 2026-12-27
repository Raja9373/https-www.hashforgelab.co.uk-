import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw, Calculator, Zap, Flame, Dice5, ArrowRightLeft } from 'lucide-react';
import {
  CalculatorPageConfig,
  TARIFF_PRESETS,
  TariffPreset
} from '../data/calculators';
import { ProgrammaticSeoFooter } from './ProgrammaticSeoFooter';

interface CalculatorPageViewProps {
  config: CalculatorPageConfig;
  onNavigatePath: (path: string) => void;
  onLaunchSimulator: () => void;
}

const HASHRATE_UNITS = [
  { id: 'H/s', label: 'Hashes / sec (H/s)', exp: 0 },
  { id: 'KH/s', label: 'Kilohashes / sec (KH/s)', exp: 3 },
  { id: 'MH/s', label: 'Megahashes / sec (MH/s)', exp: 6 },
  { id: 'GH/s', label: 'Gigahashes / sec (GH/s)', exp: 9 },
  { id: 'TH/s', label: 'Terahashes / sec (TH/s)', exp: 12 },
  { id: 'PH/s', label: 'Petahashes / sec (PH/s)', exp: 15 },
  { id: 'EH/s', label: 'Exahashes / sec (EH/s)', exp: 18 }
] as const;

const SOLO_NETWORKS = [
  {
    id: 'btc',
    name: 'Bitcoin (BTC)',
    algorithm: 'SHA-256',
    unit: 'TH/s',
    networkHashrateInUnit: 820_000_000, // 820 EH/s in TH/s
    blocksPerDay: 144,
    blockRewardCoins: 3.125,
    coinPriceUsd: 92000,
    symbol: 'BTC',
    presets: [
      { label: 'Bitaxe Gamma (1.2 TH/s)', value: 1.2 },
      { label: 'NerdQaxe++ (4.8 TH/s)', value: 4.8 },
      { label: 'Antminer S21 Pro (234 TH/s)', value: 234 },
      { label: 'Antminer S21 XP (270 TH/s)', value: 270 }
    ]
  },
  {
    id: 'kas',
    name: 'Kaspa (KAS)',
    algorithm: 'kHeavyHash',
    unit: 'TH/s',
    networkHashrateInUnit: 1_250_000, // 1.25 EH/s in TH/s
    blocksPerDay: 86_400,
    blockRewardCoins: 55,
    coinPriceUsd: 0.14,
    symbol: 'KAS',
    presets: [
      { label: 'KS0 Ultra (0.4 TH/s)', value: 0.4 },
      { label: 'IceRiver KS5L (12 TH/s)', value: 12 },
      { label: 'KS5 Pro (21 TH/s)', value: 21 }
    ]
  },
  {
    id: 'ltc',
    name: 'Litecoin (LTC)',
    algorithm: 'Scrypt',
    unit: 'GH/s',
    networkHashrateInUnit: 2_100_000, // 2.1 PH/s in GH/s
    blocksPerDay: 576,
    blockRewardCoins: 6.25,
    coinPriceUsd: 95,
    symbol: 'LTC',
    presets: [
      { label: 'Mini-DOGE III (0.7 GH/s)', value: 0.7 },
      { label: 'Antminer L7 (9.5 GH/s)', value: 9.5 },
      { label: 'Antminer L9 (16 GH/s)', value: 16 }
    ]
  },
  {
    id: 'xmr',
    name: 'Monero (XMR)',
    algorithm: 'RandomX',
    unit: 'KH/s',
    networkHashrateInUnit: 3_100_000, // 3.1 GH/s in KH/s
    blocksPerDay: 720,
    blockRewardCoins: 0.6,
    coinPriceUsd: 185,
    symbol: 'XMR',
    presets: [
      { label: 'Ryzen 5 5600X (7.5 KH/s)', value: 7.5 },
      { label: 'Ryzen 9 7950X (21.5 KH/s)', value: 21.5 },
      { label: 'EPYC 9654 Rig (95 KH/s)', value: 95 }
    ]
  }
];

function formatUsd(val: number): string {
  const sign = val < 0 ? '-' : '';
  const abs = Math.abs(val);
  return `${sign}$${abs.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function formatMetricNumber(val: number): string {
  if (!Number.isFinite(val) || val === 0) return '0';
  if (val >= 1e12 || (val > 0 && val < 1e-6)) {
    return val.toExponential(4);
  }
  return val.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

function formatOddsOneIn(prob: number): string {
  if (prob <= 0) return 'N/A';
  if (prob >= 0.9999) return '> 99.99%';
  const oneIn = 1 / prob;
  if (oneIn < 2) return `${(prob * 100).toFixed(2)}%`;
  if (oneIn >= 1e9) return `1 in ${(oneIn / 1e9).toFixed(2)} billion`;
  if (oneIn >= 1e6) return `1 in ${(oneIn / 1e6).toFixed(2)} million`;
  if (oneIn >= 1e3) return `1 in ${Math.round(oneIn).toLocaleString()}`;
  return `1 in ${oneIn.toFixed(1)}`;
}

function formatDurationDays(days: number): string {
  if (!Number.isFinite(days) || days <= 0) return 'N/A';
  if (days < 1) return `${(days * 24).toFixed(1)} hours`;
  if (days < 60) return `${days.toFixed(1)} days`;
  if (days < 730) return `${(days / 30.44).toFixed(1)} months`;
  const years = days / 365.25;
  if (years >= 1000) return `${Math.round(years).toLocaleString()} years`;
  return `${years.toFixed(1)} years`;
}

export const CalculatorPageView: React.FC<CalculatorPageViewProps> = ({
  config,
  onNavigatePath,
  onLaunchSimulator
}) => {
  // Shared profitability state
  const [hashrate, setHashrate] = useState<number>(config.defaultHashrate);
  const [powerWatts, setPowerWatts] = useState<number>(config.defaultPowerWatts);
  const [poolFeePct, setPoolFeePct] = useState<number>(config.defaultPoolFeePct);
  const [coinPriceUsd, setCoinPriceUsd] = useState<number>(config.defaultCoinPriceUsd);
  const [mergedPriceUsd, setMergedPriceUsd] = useState<number>(
    config.mergedCoin?.defaultPriceUsd ?? 0
  );
  const [selectedPreset, setSelectedPreset] = useState<TariffPreset>(TARIFF_PRESETS[3]); // $0.06 Hosting default
  const [tariffUsd, setTariffUsd] = useState<number>(TARIFF_PRESETS[3].rateUsd);

  // Hashrate converter state
  const [convInput, setConvInput] = useState<number>(234);
  const [convUnit, setConvUnit] = useState<string>('TH/s');

  // Electricity cost calculator state
  const [elecWatts, setElecWatts] = useState<number>(3510);
  const [elecRigCount, setElecRigCount] = useState<number>(1);
  const [elecHoursPerDay, setElecHoursPerDay] = useState<number>(24);
  const [elecPue, setElecPue] = useState<number>(1.05);
  const [elecExpectedDailyRevUsd, setElecExpectedDailyRevUsd] = useState<number>(12.0);

  // Solo odds state
  const [soloNetworkId, setSoloNetworkId] = useState<string>('btc');
  const [soloHashrate, setSoloHashrate] = useState<number>(1.2);

  // Sync defaults whenever route changes between calculators
  useEffect(() => {
    setHashrate(config.defaultHashrate);
    setPowerWatts(config.defaultPowerWatts);
    setPoolFeePct(config.defaultPoolFeePct);
    setCoinPriceUsd(config.defaultCoinPriceUsd);
    setMergedPriceUsd(config.mergedCoin?.defaultPriceUsd ?? 0);
  }, [config]);

  const applyTariffPreset = (preset: TariffPreset) => {
    setSelectedPreset(preset);
    setTariffUsd(preset.rateUsd);
  };

  const resetDefaults = () => {
    setHashrate(config.defaultHashrate);
    setPowerWatts(config.defaultPowerWatts);
    setPoolFeePct(config.defaultPoolFeePct);
    setCoinPriceUsd(config.defaultCoinPriceUsd);
    setMergedPriceUsd(config.mergedCoin?.defaultPriceUsd ?? 0);
    applyTariffPreset(TARIFF_PRESETS[3]);
    setConvInput(234);
    setConvUnit('TH/s');
    setElecWatts(3510);
    setElecRigCount(1);
    setElecHoursPerDay(24);
    setElecPue(1.05);
    setElecExpectedDailyRevUsd(12.0);
    setSoloNetworkId('btc');
    setSoloHashrate(1.2);
  };

  // --- Standard Profitability Math ---
  const safeHashrate = Math.max(0, hashrate || 0);
  const safeWatts = Math.max(0, powerWatts || 0);
  const safeFee = Math.min(100, Math.max(0, poolFeePct || 0)) / 100;
  const safeTariff = Math.max(0, tariffUsd || 0);

  const dailyPrimaryCoins = safeHashrate * config.baselineCoinsPerUnitPerDay * (1 - safeFee);
  const dailyPrimaryUsd = dailyPrimaryCoins * Math.max(0, coinPriceUsd || 0);
  const dailyMergedCoins = config.mergedCoin
    ? safeHashrate * config.mergedCoin.baselineCoinsPerUnitPerDay * (1 - safeFee)
    : 0;
  const dailyMergedUsd = dailyMergedCoins * Math.max(0, mergedPriceUsd || 0);
  const dailyGrossUsd = dailyPrimaryUsd + dailyMergedUsd;
  const dailyKwh = (safeWatts / 1000) * 24;
  const dailyPowerCostUsd = dailyKwh * safeTariff;
  const dailyNetUsd = dailyGrossUsd - dailyPowerCostUsd;
  const breakEvenUsdPerKwh = dailyKwh > 0 ? dailyGrossUsd / dailyKwh : 0;
  const efficiencyVal =
    safeHashrate > 0
      ? config.hashrateUnit === 'KH/s'
        ? (safeHashrate * 1000) / Math.max(1, safeWatts)
        : safeWatts / safeHashrate
      : 0;
  const efficiencyUnit =
    config.hashrateUnit === 'KH/s' ? 'H/W' : `J/${config.hashrateUnit.replace('/s', '')}`;

  const renderProfitabilityTool = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Inputs */}
      <div className="lg:col-span-5 rounded-2xl bg-[#0a1020] border border-white/10 p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-orbitron font-bold text-base text-white">
            Mining Parameters
          </h2>
          <button
            type="button"
            onClick={resetDefaults}
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        {/* Regional Electricity Presets */}
        <div>
          <span className="block text-xs text-gray-400 mb-2">
            Regional Electricity Rate Presets
          </span>
          <div className="grid grid-cols-2 gap-2">
            {TARIFF_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyTariffPreset(preset)}
                className={`px-3 py-2 rounded-lg text-xs font-mono text-left transition-colors cursor-pointer border ${
                  selectedPreset.id === preset.id && Math.abs(tariffUsd - preset.rateUsd) < 0.002
                    ? 'bg-[#00ff88]/15 border-[#00ff88] text-[#00ff88] font-semibold'
                    : 'bg-white/[0.03] border-white/10 text-gray-300 hover:border-white/25'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Hardware Presets for Monero / BTC / LTC */}
        {config.slug === 'monero-cpu-mining-calculator' && (
          <div>
            <span className="block text-xs text-gray-400 mb-2">Quick CPU Presets</span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: 'Ryzen 9 7950X', kh: 21.5, w: 145 },
                { name: 'Ryzen 9 5950X', kh: 16.2, w: 135 },
                { name: 'Intel i9-14900K', kh: 14.8, w: 185 },
                { name: 'EPYC 9654', kh: 95.0, w: 360 }
              ].map((cpu) => (
                <button
                  key={cpu.name}
                  type="button"
                  onClick={() => {
                    setHashrate(cpu.kh);
                    setPowerWatts(cpu.w);
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-gray-200 text-left cursor-pointer"
                >
                  <span className="font-medium block">{cpu.name}</span>
                  <span className="text-[11px] font-mono text-gray-400">
                    {cpu.kh} KH/s · {cpu.w} W
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs text-gray-300 mb-1.5">
              Hashrate ({config.hashrateUnit})
            </span>
            <input
              type="number"
              min="0"
              step="any"
              value={hashrate}
              onChange={(e) => setHashrate(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
            />
          </label>

          <label className="block">
            <span className="block text-xs text-gray-300 mb-1.5">Power Consumption (Watts)</span>
            <input
              type="number"
              min="0"
              step="1"
              value={powerWatts}
              onChange={(e) => setPowerWatts(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
            />
          </label>

          <label className="block">
            <span className="block text-xs text-gray-300 mb-1.5">Electricity Cost ($/kWh USD)</span>
            <input
              type="number"
              min="0"
              step="0.005"
              value={tariffUsd}
              onChange={(e) => setTariffUsd(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
            />
          </label>

          <label className="block">
            <span className="block text-xs text-gray-300 mb-1.5">Pool Fee (%)</span>
            <input
              type="number"
              min="0"
              max="50"
              step="0.1"
              value={poolFeePct}
              onChange={(e) => setPoolFeePct(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
            />
          </label>

          <label className="block">
            <span className="block text-xs text-gray-300 mb-1.5">
              {config.coinSymbol} Reference Price (USD)
            </span>
            <input
              type="number"
              min="0"
              step="any"
              value={coinPriceUsd}
              onChange={(e) => setCoinPriceUsd(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00d4ff]"
            />
          </label>

          {config.mergedCoin && (
            <label className="block">
              <span className="block text-xs text-gray-300 mb-1.5">
                {config.mergedCoin.symbol} Merged Price (USD)
              </span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={mergedPriceUsd}
                onChange={(e) => setMergedPriceUsd(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00d4ff]"
              />
            </label>
          )}
        </div>

        <div className="pt-3 border-t border-white/10 text-xs text-gray-400 space-y-1 font-mono">
          <div>Network Hashrate: {config.networkHashrateLabel}</div>
          <div>Block Reward: {config.blockRewardLabel}</div>
          <div>Difficulty Baseline: {config.networkDifficultyLabel}</div>
        </div>
      </div>

      {/* Right: Results Dashboard */}
      <div className="lg:col-span-7 space-y-5">
        {/* Primary KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
            <div className="text-xs text-gray-400 mb-1">Daily Net Profit</div>
            <div
              className={`font-mono font-bold text-2xl tabular-nums ${
                dailyNetUsd >= 0 ? 'text-[#00ff88]' : 'text-rose-400'
              }`}
            >
              {formatUsd(dailyNetUsd)}
            </div>
            <div className="text-xs text-gray-400 mt-1">
              {dailyNetUsd >= 0 ? 'Net Positive Margin' : 'Below Electricity Cost'}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
            <div className="text-xs text-gray-400 mb-1">Monthly Net Profit (30d)</div>
            <div
              className={`font-mono font-bold text-2xl tabular-nums ${
                dailyNetUsd >= 0 ? 'text-white' : 'text-rose-400'
              }`}
            >
              {formatUsd(dailyNetUsd * 30)}
            </div>
            <div className="text-xs font-mono text-gray-400 mt-1 tabular-nums">
              Power: {formatUsd(dailyPowerCostUsd * 30)} / mo
            </div>
          </div>

          <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
            <div className="text-xs text-gray-400 mb-1">Break-Even Electricity</div>
            <div className="font-mono font-bold text-2xl text-[#00d4ff] tabular-nums">
              ${breakEvenUsdPerKwh.toFixed(3)}/kWh
            </div>
            <div className="text-xs font-mono text-gray-400 mt-1 tabular-nums">
              Efficiency: {efficiencyVal.toFixed(1)} {efficiencyUnit}
            </div>
          </div>
        </div>

        {/* Merged Mining Split Banner if LTC + DOGE */}
        {config.mergedCoin && (
          <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
            <div className="text-xs text-gray-400 font-mono mb-3">
              AuxPoW Daily Merged Output Split (After {poolFeePct}% Pool Fee)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-400">Primary: {config.coinName}</div>
                <div className="font-mono text-lg font-bold text-white tabular-nums">
                  {dailyPrimaryCoins.toFixed(5)} {config.coinSymbol}
                </div>
                <div className="text-xs font-mono text-[#00d4ff] tabular-nums">
                  {formatUsd(dailyPrimaryUsd)} / day (
                  {dailyGrossUsd > 0 ? ((dailyPrimaryUsd / dailyGrossUsd) * 100).toFixed(1) : '0.0'}%)
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-400">Merged: {config.mergedCoin.name}</div>
                <div className="font-mono text-lg font-bold text-white tabular-nums">
                  {dailyMergedCoins.toFixed(2)} {config.mergedCoin.symbol}
                </div>
                <div className="text-xs font-mono text-[#00ff88] tabular-nums">
                  {formatUsd(dailyMergedUsd)} / day (
                  {dailyGrossUsd > 0 ? ((dailyMergedUsd / dailyGrossUsd) * 100).toFixed(1) : '0.0'}%)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full Timeframe Breakdown Table */}
        <div className="rounded-2xl bg-[#0a1020] border border-white/10 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-semibold text-sm text-white">
              Projected Earnings &amp; Power Schedule
            </h3>
            <span className="text-xs font-mono text-gray-400 tabular-nums">
              {dailyKwh.toFixed(2)} kWh/day
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-mono text-xs">
                  <th className="text-left px-5 py-3 font-medium">Period</th>
                  <th className="text-right px-4 py-3 font-medium">
                    {config.coinSymbol} Mined
                  </th>
                  <th className="text-right px-4 py-3 font-medium">Gross Rev</th>
                  <th className="text-right px-4 py-3 font-medium">Electricity</th>
                  <th className="text-right px-5 py-3 font-medium">Net Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                {[
                  { label: 'Daily (24h)', mult: 1 },
                  { label: 'Weekly (7d)', mult: 7 },
                  { label: 'Monthly (30d)', mult: 30 },
                  { label: 'Yearly (365d)', mult: 365 }
                ].map((row) => {
                  const net = dailyNetUsd * row.mult;
                  return (
                    <tr key={row.label} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-3 text-gray-200 font-sans">{row.label}</td>
                      <td className="px-4 py-3 text-right text-gray-200">
                        {(dailyPrimaryCoins * row.mult).toFixed(
                          config.coinSymbol === 'BTC' ? 6 : 4
                        )}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-200">
                        {formatUsd(dailyGrossUsd * row.mult)}
                      </td>
                      <td className="px-4 py-3 text-right text-amber-300">
                        {formatUsd(dailyPowerCostUsd * row.mult)}
                      </td>
                      <td
                        className={`px-5 py-3 text-right font-semibold ${
                          net >= 0 ? 'text-[#00ff88]' : 'text-rose-400'
                        }`}
                      >
                        {formatUsd(net)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHashrateConverter = () => {
    const activeUnitObj = HASHRATE_UNITS.find((u) => u.id === convUnit) ?? HASHRATE_UNITS[4];
    const baseHashesPerSec = Math.max(0, convInput || 0) * Math.pow(10, activeUnitObj.exp);

    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5 text-[#00ff88]" />
              <h2 className="font-orbitron font-bold text-base text-white">
                Enter Hashrate Value &amp; Source Unit
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Ryzen 9 7950X (21.5 KH/s)', val: 21.5, unit: 'KH/s' },
                { label: 'RTX 4090 (65 MH/s)', val: 65, unit: 'MH/s' },
                { label: 'Antminer L9 (16 GH/s)', val: 16, unit: 'GH/s' },
                { label: 'Bitaxe Gamma (1.2 TH/s)', val: 1.2, unit: 'TH/s' },
                { label: 'Antminer S21 Pro (234 TH/s)', val: 234, unit: 'TH/s' }
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setConvInput(p.val);
                    setConvUnit(p.unit);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs text-gray-200 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs text-gray-300 mb-1.5">Hashrate Value</span>
              <input
                type="number"
                min="0"
                step="any"
                value={convInput}
                onChange={(e) => setConvInput(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-3 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-base tabular-nums focus:outline-none focus:border-[#00ff88]"
              />
            </label>
            <label className="block">
              <span className="block text-xs text-gray-300 mb-1.5">Source Unit</span>
              <select
                value={convUnit}
                onChange={(e) => setConvUnit(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-base focus:outline-none focus:border-[#00ff88]"
              >
                {HASHRATE_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* All 7 Converted Units Table */}
        <div className="rounded-2xl bg-[#0a1020] border border-white/10 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-semibold text-sm text-white">
              Converted Hashrate Across All 7 SI Units
            </h3>
            <span className="text-xs font-mono text-gray-400">1,000× Decimal Steps</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono text-gray-400">
                  <th className="text-left px-5 py-3">Unit</th>
                  <th className="text-left px-4 py-3">SI Factor</th>
                  <th className="text-right px-5 py-3">Converted Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                {HASHRATE_UNITS.map((u) => {
                  const converted = baseHashesPerSec / Math.pow(10, u.exp);
                  const isSource = u.id === convUnit;
                  return (
                    <tr
                      key={u.id}
                      className={isSource ? 'bg-[#00ff88]/[0.07]' : 'hover:bg-white/[0.02]'}
                    >
                      <td className="px-5 py-3 text-white font-semibold">
                        {u.id}{' '}
                        <span className="text-xs font-normal text-gray-400 font-sans ml-1">
                          ({u.label.split(' (')[0]})
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">10^{u.exp} H/s</td>
                      <td className="px-5 py-3 text-right text-[#00ff88] font-semibold">
                        {formatMetricNumber(converted)} {u.id}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderElectricityCalculator = () => {
    const totalWatts = Math.max(0, elecWatts || 0) * Math.max(1, elecRigCount || 1) * Math.max(1, elecPue || 1);
    const kwhDay = (totalWatts / 1000) * Math.min(24, Math.max(0, elecHoursPerDay || 0));
    const costDayUsd = kwhDay * safeTariff;
    const btuPerHr = totalWatts * 3.412;
    const breakEvenTariff = kwhDay > 0 ? Math.max(0, elecExpectedDailyRevUsd || 0) / kwhDay : 0;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-2xl bg-[#0a1020] border border-white/10 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-orbitron font-bold text-base text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#00ff88]" /> Power &amp; Tariff Inputs
              </h2>
              <button
                type="button"
                onClick={resetDefaults}
                className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {TARIFF_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyTariffPreset(preset)}
                  className={`px-3 py-2 rounded-lg text-xs font-mono text-left border cursor-pointer ${
                    selectedPreset.id === preset.id && Math.abs(tariffUsd - preset.rateUsd) < 0.002
                      ? 'bg-[#00ff88]/15 border-[#00ff88] text-[#00ff88] font-semibold'
                      : 'bg-white/[0.03] border-white/10 text-gray-300 hover:border-white/25'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs text-gray-300 mb-1.5">Power per Rig (Watts)</span>
                <input
                  type="number"
                  min="1"
                  value={elecWatts}
                  onChange={(e) => setElecWatts(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
                />
              </label>

              <label className="block">
                <span className="block text-xs text-gray-300 mb-1.5">Number of Rigs</span>
                <input
                  type="number"
                  min="1"
                  max="10000"
                  value={elecRigCount}
                  onChange={(e) => setElecRigCount(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
                />
              </label>

              <label className="block">
                <span className="block text-xs text-gray-300 mb-1.5">Operating Hours / Day</span>
                <input
                  type="number"
                  min="1"
                  max="24"
                  value={elecHoursPerDay}
                  onChange={(e) => setElecHoursPerDay(Math.min(24, Math.max(0, parseFloat(e.target.value) || 0)))}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
                />
              </label>

              <label className="block">
                <span className="block text-xs text-gray-300 mb-1.5">Cooling Overhead (PUE)</span>
                <input
                  type="number"
                  min="1.0"
                  max="2.0"
                  step="0.01"
                  value={elecPue}
                  onChange={(e) => setElecPue(Math.max(1, parseFloat(e.target.value) || 1))}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
                />
              </label>

              <label className="block">
                <span className="block text-xs text-gray-300 mb-1.5">Electricity Rate ($/kWh)</span>
                <input
                  type="number"
                  min="0"
                  step="0.005"
                  value={tariffUsd}
                  onChange={(e) => setTariffUsd(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
                />
              </label>

              <label className="block">
                <span className="block text-xs text-gray-300 mb-1.5">Gross Daily Revenue ($)</span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={elecExpectedDailyRevUsd}
                  onChange={(e) => setElecExpectedDailyRevUsd(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00d4ff]"
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
                <div className="text-xs text-gray-400 mb-1">Monthly Power Bill</div>
                <div className="font-mono font-bold text-2xl text-amber-300 tabular-nums">
                  {formatUsd(costDayUsd * 30)}
                </div>
                <div className="text-xs font-mono text-gray-400 mt-1 tabular-nums">
                  {(kwhDay * 30).toFixed(0)} kWh / mo
                </div>
              </div>

              <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
                <div className="text-xs text-gray-400 mb-1">Break-Even Tariff</div>
                <div className="font-mono font-bold text-2xl text-[#00d4ff] tabular-nums">
                  ${breakEvenTariff.toFixed(3)}/kWh
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Max rate before net loss
                </div>
              </div>

              <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
                <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-orange-400" /> Thermal Output
                </div>
                <div className="font-mono font-bold text-2xl text-white tabular-nums">
                  {Math.round(btuPerHr).toLocaleString()}
                </div>
                <div className="text-xs font-mono text-gray-400 mt-1">BTU / hour heat load</div>
              </div>
            </div>

            {/* 4-Region Comparison Table */}
            <div className="rounded-2xl bg-[#0a1020] border border-white/10 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-white/10">
                <h3 className="font-semibold text-sm text-white">
                  UK vs. US vs. EU vs. Hosting Cost Comparison ({kwhDay.toFixed(1)} kWh/day)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 font-mono text-xs text-gray-400">
                      <th className="text-left px-5 py-3">Region Preset</th>
                      <th className="text-right px-4 py-3">Daily Bill</th>
                      <th className="text-right px-4 py-3">Monthly Bill</th>
                      <th className="text-right px-5 py-3">Yearly Bill</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                    {TARIFF_PRESETS.map((p) => {
                      const localDaily = kwhDay * p.rateLocal;
                      return (
                        <tr key={p.id} className="hover:bg-white/[0.02]">
                          <td className="px-5 py-3 font-sans text-gray-200">{p.label}</td>
                          <td className="px-4 py-3 text-right text-gray-200">
                            {p.currencySymbol}
                            {localDaily.toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right text-amber-300">
                            {p.currencySymbol}
                            {(localDaily * 30).toFixed(2)}
                          </td>
                          <td className="px-5 py-3 text-right text-white font-semibold">
                            {p.currencySymbol}
                            {(localDaily * 365).toLocaleString(undefined, {
                              maximumFractionDigits: 0
                            })}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSoloOddsCalculator = () => {
    const net = SOLO_NETWORKS.find((n) => n.id === soloNetworkId) ?? SOLO_NETWORKS[0];
    const h = Math.max(0, soloHashrate || 0);
    const share = h / net.networkHashrateInUnit;
    const lambdaDay = share * net.blocksPerDay;
    const probBlock = share;
    const probDay = 1 - Math.exp(-lambdaDay);
    const probMonth = 1 - Math.exp(-lambdaDay * 30);
    const probYear = 1 - Math.exp(-lambdaDay * 365.25);
    const prob5Year = 1 - Math.exp(-lambdaDay * 365.25 * 5);
    const expectedDays = lambdaDay > 0 ? 1 / lambdaDay : Infinity;
    const blockValueUsd = net.blockRewardCoins * net.coinPriceUsd;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-[#0a1020] border border-white/10 p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Dice5 className="w-5 h-5 text-[#00ff88]" />
            <h2 className="font-orbitron font-bold text-base text-white">
              Select Coin &amp; Solo Hashrate
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {SOLO_NETWORKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSoloNetworkId(item.id);
                  setSoloHashrate(item.presets[0].value);
                }}
                className={`px-3 py-2 rounded-lg text-xs text-left border cursor-pointer ${
                  soloNetworkId === item.id
                    ? 'bg-[#00ff88]/15 border-[#00ff88] text-[#00ff88] font-semibold'
                    : 'bg-white/[0.03] border-white/10 text-gray-300 hover:border-white/25'
                }`}
              >
                <div>{item.name}</div>
                <div className="text-[11px] font-mono text-gray-400">{item.algorithm}</div>
              </button>
            ))}
          </div>

          <label className="block">
            <span className="block text-xs text-gray-300 mb-1.5">
              Your Solo Hashrate ({net.unit})
            </span>
            <input
              type="number"
              min="0"
              step="any"
              value={soloHashrate}
              onChange={(e) => setSoloHashrate(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
            />
          </label>

          <div>
            <span className="block text-xs text-gray-400 mb-2">Hardware Quick Presets</span>
            <div className="flex flex-wrap gap-2">
              {net.presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setSoloHashrate(p.value)}
                  className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs text-gray-200 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 text-xs font-mono text-gray-400 space-y-1">
            <div>Network Baseline: {net.networkHashrateInUnit.toLocaleString()} {net.unit}</div>
            <div>
              Block Reward: {net.blockRewardCoins} {net.symbol} (~{formatUsd(blockValueUsd)})
            </div>
            <div>Blocks / Day: {net.blocksPerDay.toLocaleString()}</div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
              <div className="text-xs text-gray-400 mb-1">Average Time to Solve 1 Block</div>
              <div className="font-mono font-bold text-2xl text-[#00ff88] tabular-nums">
                {formatDurationDays(expectedDays)}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Poisson mean across exponential distribution
              </div>
            </div>

            <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
              <div className="text-xs text-gray-400 mb-1">Full Block Jackpot Value</div>
              <div className="font-mono font-bold text-2xl text-[#00d4ff] tabular-nums">
                {formatUsd(blockValueUsd)}
              </div>
              <div className="text-xs font-mono text-gray-400 mt-1">
                {net.blockRewardCoins} {net.symbol} (before solo pool fee)
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0a1020] border border-white/10 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-white/10">
              <h3 className="font-semibold text-sm text-white">
                Probability of Finding ≥ 1 Solo {net.symbol} Block
              </h3>
            </div>
            <table className="w-full text-xs sm:text-sm">
              <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                {[
                  { period: 'Next Single Block', prob: probBlock },
                  { period: 'Within 24 Hours (1 Day)', prob: probDay },
                  { period: 'Within 30 Days (1 Month)', prob: probMonth },
                  { period: 'Within 1 Year', prob: probYear },
                  { period: 'Within 5 Years', prob: prob5Year }
                ].map((r) => (
                  <tr key={r.period} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-3 font-sans text-gray-200">{r.period}</td>
                    <td className="px-4 py-3 text-right text-[#00ff88] font-semibold">
                      {formatOddsOneIn(r.prob)}
                    </td>
                    <td className="px-5 py-3 text-right text-gray-400">
                      {(r.prob * 100).toFixed(r.prob < 0.0001 ? 6 : 3)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Top Return & Breadcrumb Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePath('/');
          }}
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-300 hover:text-[#00ff88] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to HashForge Lab Hub</span>
        </a>
        <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
          <span>{config.category}</span>
          <span aria-hidden="true">·</span>
          <span>{config.algorithm}</span>
          <span aria-hidden="true">·</span>
          <span>{config.baselineUpdated}</span>
        </div>
      </div>

      {/* Page Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00ff88] mb-2">
          <Calculator className="w-4 h-4" />
          <span>100% Client-Side Offline Calculator · Verified Static Baselines</span>
        </div>
        <h1 className="font-orbitron font-extrabold text-2xl sm:text-4xl text-white leading-tight mb-3 text-balance">
          {config.h1}
        </h1>
        {config.quickAnswer && (
          <div className="quick-answer-box !mx-0 !max-w-3xl !mb-4" role="region" aria-label="Quick Answer">
            <p>
              <strong>Quick Answer:</strong>{' '}
              {config.quickAnswer.replace(/^Quick Answer:\s*/, '')}
            </p>
          </div>
        )}
        <p className="text-sm sm:text-base text-gray-300 max-w-3xl leading-relaxed">
          {config.metaDescription}
        </p>
      </header>

      {/* Main Interactive Tool */}
      {config.slug === 'hashrate-converter'
        ? renderHashrateConverter()
        : config.slug === 'mining-electricity-cost'
        ? renderElectricityCalculator()
        : config.slug === 'solo-mining-odds'
        ? renderSoloOddsCalculator()
        : renderProfitabilityTool()}

      {/* Methodology, Risk/Difficulty Note, 4-Question FAQ, and 6 Internal Links */}
      <ProgrammaticSeoFooter
        subjectName={config.shortName}
        formulaBreakdown={config.formulaBreakdown}
        faqs={config.faqs}
        relatedLinks={config.relatedLinks}
        onNavigatePath={onNavigatePath}
        onLaunchSimulator={onLaunchSimulator}
      />
    </div>
  );
};
