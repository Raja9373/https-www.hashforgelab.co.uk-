import React, { useState, useEffect } from 'react';
import { ArrowLeft, Cpu, RotateCcw } from 'lucide-react';
import { HardwareBenchmarkConfig } from '../data/hardware';
import { TARIFF_PRESETS, TariffPreset } from '../data/calculators';
import { ProgrammaticSeoFooter } from './ProgrammaticSeoFooter';

interface HardwareBenchmarkViewProps {
  hardware: HardwareBenchmarkConfig;
  onNavigatePath: (path: string) => void;
  onLaunchSimulator: () => void;
}

function formatUsd(val: number): string {
  const sign = val < 0 ? '-' : '';
  return `${sign}$${Math.abs(val).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export const HardwareBenchmarkView: React.FC<HardwareBenchmarkViewProps> = ({
  hardware,
  onNavigatePath,
  onLaunchSimulator
}) => {
  const [unitCount, setUnitCount] = useState<number>(1);
  const [hashrate, setHashrate] = useState<number>(hardware.hashrate);
  const [powerWatts, setPowerWatts] = useState<number>(hardware.powerWatts);
  const [poolFeePct, setPoolFeePct] = useState<number>(hardware.defaultPoolFeePct);
  const [primaryPriceUsd, setPrimaryPriceUsd] = useState<number>(hardware.primaryCoin.defaultPriceUsd);
  const [mergedPriceUsd, setMergedPriceUsd] = useState<number>(
    hardware.mergedCoin?.defaultPriceUsd ?? 0
  );
  const [selectedPreset, setSelectedPreset] = useState<TariffPreset>(TARIFF_PRESETS[3]); // $0.06 Hosting
  const [tariffUsd, setTariffUsd] = useState<number>(TARIFF_PRESETS[3].rateUsd);

  useEffect(() => {
    setUnitCount(1);
    setHashrate(hardware.hashrate);
    setPowerWatts(hardware.powerWatts);
    setPoolFeePct(hardware.defaultPoolFeePct);
    setPrimaryPriceUsd(hardware.primaryCoin.defaultPriceUsd);
    setMergedPriceUsd(hardware.mergedCoin?.defaultPriceUsd ?? 0);
  }, [hardware]);

  const applyPreset = (preset: TariffPreset) => {
    setSelectedPreset(preset);
    setTariffUsd(preset.rateUsd);
  };

  const resetDefaults = () => {
    setUnitCount(1);
    setHashrate(hardware.hashrate);
    setPowerWatts(hardware.powerWatts);
    setPoolFeePct(hardware.defaultPoolFeePct);
    setPrimaryPriceUsd(hardware.primaryCoin.defaultPriceUsd);
    setMergedPriceUsd(hardware.mergedCoin?.defaultPriceUsd ?? 0);
    applyPreset(TARIFF_PRESETS[3]);
  };

  const qty = Math.max(1, unitCount || 1);
  const totalHashrate = Math.max(0, hashrate || 0) * qty;
  const totalWatts = Math.max(0, powerWatts || 0) * qty;
  const feeMult = 1 - Math.min(100, Math.max(0, poolFeePct || 0)) / 100;

  const dailyPrimaryCoins = totalHashrate * hardware.primaryCoin.baselineCoinsPerUnitPerDay * feeMult;
  const dailyPrimaryUsd = dailyPrimaryCoins * Math.max(0, primaryPriceUsd || 0);
  const dailyMergedCoins = hardware.mergedCoin
    ? totalHashrate * hardware.mergedCoin.baselineCoinsPerUnitPerDay * feeMult
    : 0;
  const dailyMergedUsd = dailyMergedCoins * Math.max(0, mergedPriceUsd || 0);

  const dailyGrossUsd = dailyPrimaryUsd + dailyMergedUsd;
  const dailyKwh = (totalWatts / 1000) * 24;
  const dailyPowerCostUsd = dailyKwh * Math.max(0, tariffUsd || 0);
  const dailyNetUsd = dailyGrossUsd - dailyPowerCostUsd;
  const breakEvenUsdPerKwh = dailyKwh > 0 ? dailyGrossUsd / dailyKwh : 0;
  const estPaybackDays =
    dailyNetUsd > 0 ? (hardware.estimatedHardwarePriceUsd * qty) / dailyNetUsd : Infinity;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Breadcrumb & Metadata */}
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
          <span>{hardware.manufacturer}</span>
          <span aria-hidden="true">·</span>
          <span>{hardware.hardwareClass}</span>
          <span aria-hidden="true">·</span>
          <span>{hardware.algorithm}</span>
        </div>
      </div>

      {/* Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00d4ff] mb-2">
          <Cpu className="w-4 h-4" />
          <span>Verified Hardware Benchmark · Static 2026 Network Specs</span>
        </div>
        <h1 className="font-orbitron font-extrabold text-2xl sm:text-4xl text-white leading-tight mb-3 text-balance">
          {hardware.h1}
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-3xl leading-relaxed">
          {hardware.overviewSummary}
        </p>
      </header>

      {/* Main Split: Hardware Profit Controls + Live Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Controls */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0a1020] border border-white/10 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-orbitron font-bold text-base text-white">
              Editable Tariff &amp; Rig Config
            </h2>
            <button
              type="button"
              onClick={resetDefaults}
              className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          <div>
            <span className="block text-xs text-gray-400 mb-2">
              Electricity Rate Presets (UK, US, EU, Hosting)
            </span>
            <div className="grid grid-cols-2 gap-2">
              {TARIFF_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`px-3 py-2 rounded-lg text-xs font-mono text-left border cursor-pointer transition-colors ${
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs text-gray-300 mb-1.5">Number of Units</span>
              <input
                type="number"
                min="1"
                max="1000"
                value={unitCount}
                onChange={(e) => setUnitCount(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
              />
            </label>

            <label className="block">
              <span className="block text-xs text-gray-300 mb-1.5">
                Electricity ($/kWh USD)
              </span>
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
              <span className="block text-xs text-gray-300 mb-1.5">
                Hashrate / Unit ({hardware.hashrateUnit})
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
              <span className="block text-xs text-gray-300 mb-1.5">Power / Unit (Watts)</span>
              <input
                type="number"
                min="0"
                value={powerWatts}
                onChange={(e) => setPowerWatts(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00ff88]"
              />
            </label>

            <label className="block">
              <span className="block text-xs text-gray-300 mb-1.5">
                {hardware.primaryCoin.symbol} Price (USD)
              </span>
              <input
                type="number"
                min="0"
                step="any"
                value={primaryPriceUsd}
                onChange={(e) => setPrimaryPriceUsd(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#050812] border border-white/15 text-white font-mono text-sm tabular-nums focus:outline-none focus:border-[#00d4ff]"
              />
            </label>

            {hardware.mergedCoin ? (
              <label className="block">
                <span className="block text-xs text-gray-300 mb-1.5">
                  {hardware.mergedCoin.symbol} Price (USD)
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
            ) : (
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
            )}
          </div>
        </div>

        {/* Outputs & Regional Matrix */}
        <div className="lg:col-span-7 space-y-5">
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
              <div className="text-xs font-mono text-gray-400 mt-1 tabular-nums">
                Gross: {formatUsd(dailyGrossUsd)} · Elec: {formatUsd(dailyPowerCostUsd)}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
              <div className="text-xs text-gray-400 mb-1">Monthly Net Profit</div>
              <div
                className={`font-mono font-bold text-2xl tabular-nums ${
                  dailyNetUsd >= 0 ? 'text-white' : 'text-rose-400'
                }`}
              >
                {formatUsd(dailyNetUsd * 30)}
              </div>
              <div className="text-xs font-mono text-gray-400 mt-1 tabular-nums">
                {(dailyKwh * 30).toFixed(0)} kWh / month
              </div>
            </div>

            <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5">
              <div className="text-xs text-gray-400 mb-1">Break-Even Tariff</div>
              <div className="font-mono font-bold text-2xl text-[#00d4ff] tabular-nums">
                ${breakEvenUsdPerKwh.toFixed(3)}/kWh
              </div>
              <div className="text-xs font-mono text-gray-400 mt-1 tabular-nums">
                {Number.isFinite(estPaybackDays)
                  ? `Est. ROI: ~${Math.round(estPaybackDays)} days`
                  : 'Unprofitable at current tariff'}
              </div>
            </div>
          </div>

          {/* All 4 Tariffs Side-by-Side Matrix */}
          <div className="rounded-2xl bg-[#0a1020] border border-white/10 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-semibold text-sm text-white">
                {hardware.name} Net Profit by Electricity Region
              </h3>
              <span className="text-xs font-mono text-gray-400 tabular-nums">
                {totalWatts.toLocaleString()} W ({dailyKwh.toFixed(2)} kWh/d)
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 font-mono text-xs text-gray-400">
                    <th className="text-left px-5 py-3">Tariff Preset</th>
                    <th className="text-right px-4 py-3">Daily Power</th>
                    <th className="text-right px-4 py-3">Daily Net</th>
                    <th className="text-right px-5 py-3">Monthly Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                  {TARIFF_PRESETS.map((p) => {
                    const pwrUsd = dailyKwh * p.rateUsd;
                    const netDay = dailyGrossUsd - pwrUsd;
                    return (
                      <tr key={p.id} className="hover:bg-white/[0.02]">
                        <td className="px-5 py-3 font-sans text-gray-200">{p.label}</td>
                        <td className="px-4 py-3 text-right text-amber-300">
                          {formatUsd(pwrUsd)}
                        </td>
                        <td
                          className={`px-4 py-3 text-right font-semibold ${
                            netDay >= 0 ? 'text-[#00ff88]' : 'text-rose-400'
                          }`}
                        >
                          {formatUsd(netDay)}
                        </td>
                        <td
                          className={`px-5 py-3 text-right font-semibold ${
                            netDay >= 0 ? 'text-[#00ff88]' : 'text-rose-400'
                          }`}
                        >
                          {formatUsd(netDay * 30)}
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

      {/* Verified Hardware Technical Specification Table */}
      <section aria-labelledby="specs-table-heading" className="rounded-2xl bg-[#0a1020] border border-white/10 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h2 id="specs-table-heading" className="font-orbitron font-bold text-base text-white">
            {hardware.name} Technical Specifications
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 text-xs sm:text-sm">
          {[
            { k: 'Algorithm', v: hardware.algorithm },
            { k: 'Rated Hashrate', v: `${hardware.hashrate} ${hardware.hashrateUnit}` },
            { k: 'Wall Power Draw', v: `${hardware.powerWatts.toLocaleString()} W` },
            { k: 'Energy Efficiency', v: hardware.efficiencyLabel },
            { k: 'Acoustic Noise', v: hardware.noiseLevel },
            { k: 'Cooling Architecture', v: hardware.cooling },
            { k: 'Power Interface', v: hardware.voltage },
            { k: 'Reference Network', v: hardware.primaryCoin.networkLabel }
          ].map((spec) => (
            <div key={spec.k} className="p-4 border-b border-white/5">
              <div className="text-xs text-gray-400 mb-1">{spec.k}</div>
              <div className="font-mono font-semibold text-white">{spec.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Formula Breakdown, Risk/Difficulty Note, 4-Question FAQ, and 6 Internal Links */}
      <ProgrammaticSeoFooter
        subjectName={hardware.name}
        formulaBreakdown={hardware.formulaBreakdown}
        faqs={hardware.faqs}
        relatedLinks={hardware.relatedLinks}
        onNavigatePath={onNavigatePath}
        onLaunchSimulator={onLaunchSimulator}
      />
    </div>
  );
};
