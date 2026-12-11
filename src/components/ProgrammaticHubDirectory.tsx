import React from 'react';
import { Calculator, Cpu, ArrowRight } from 'lucide-react';
import { CALCULATOR_PAGES } from '../data/calculators';
import { HARDWARE_BENCHMARKS } from '../data/hardware';

interface ProgrammaticHubDirectoryProps {
  onNavigatePath: (path: string) => void;
}

export const ProgrammaticHubDirectory: React.FC<ProgrammaticHubDirectoryProps> = ({
  onNavigatePath
}) => {
  return (
    <section
      id="calculators-hardware-directory"
      aria-labelledby="hub-directory-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-12"
    >
      <div className="mb-8">
        <div className="text-xs font-mono text-[#00ff88] mb-2">
          100% Client-Side Tools · Verified 2026 Static Baselines · Zero Signup
        </div>
        <h2
          id="hub-directory-heading"
          className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white mb-2 text-balance"
        >
          Crypto Mining Profitability Calculators &amp; Hardware Benchmarks
        </h2>
        <p className="text-sm text-gray-300 max-w-3xl leading-relaxed">
          Compare Bitcoin, Kaspa, Litecoin + Dogecoin merge mining, and Monero RandomX yields, convert hashrate units, compute solo block odds, and benchmark top ASICs, home miners, GPUs, and CPUs across UK (£0.24/kWh), US ($0.12/kWh), EU (€0.30/kWh), and $0.06/kWh hosting tariffs.
        </p>
      </div>

      {/* Part 1: 7 Core Interactive Calculators */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Calculator className="w-4 h-4 text-[#00ff88]" />
          <h3 className="font-orbitron font-bold text-base sm:text-lg text-white">
            Core Interactive Mining Calculators
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CALCULATOR_PAGES.map((calc) => (
            <a
              key={calc.slug}
              href={calc.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath(calc.path);
              }}
              className="group rounded-xl bg-[#0a1020] hover:bg-[#0e172d] border border-white/10 hover:border-[#00ff88]/50 p-5 flex flex-col justify-between gap-3 transition-all"
            >
              <div>
                <div className="text-xs font-mono text-gray-400 mb-1.5">
                  <span>{calc.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{calc.algorithm}</span>
                </div>
                <h4 className="font-semibold text-sm sm:text-base text-white group-hover:text-[#00ff88] transition-colors mb-1.5">
                  {calc.shortName}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {calc.directoryDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#00ff88] group-hover:translate-x-0.5 transition-transform">
                Open calculator <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Part 2: 8 ASIC, Home Miner, GPU & CPU Hardware Benchmark Pages */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Cpu className="w-4 h-4 text-[#00d4ff]" />
          <h3 className="font-orbitron font-bold text-base sm:text-lg text-white">
            ASIC, Home Miner, GPU &amp; CPU Profitability Benchmarks
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HARDWARE_BENCHMARKS.map((hw) => (
            <a
              key={hw.slug}
              href={hw.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath(hw.path);
              }}
              className="group rounded-xl bg-[#0a1020] hover:bg-[#0e172d] border border-white/10 hover:border-[#00d4ff]/50 p-4 flex flex-col justify-between gap-3 transition-all"
            >
              <div>
                <div className="text-xs font-mono text-gray-400 mb-1">
                  <span>{hw.manufacturer}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{hw.primaryCoin.symbol}</span>
                </div>
                <h4 className="font-semibold text-sm text-white group-hover:text-[#00d4ff] transition-colors mb-1">
                  {hw.name} Benchmark
                </h4>
                <p className="text-xs font-mono text-[#00ff88] tabular-nums mb-1.5">
                  {hw.hashrate} {hw.hashrateUnit} · {hw.powerWatts.toLocaleString()} W
                </p>
                <p className="text-xs text-gray-400 leading-snug">
                  {hw.efficiencyLabel} · {hw.noiseLevel}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#00d4ff] group-hover:translate-x-0.5 transition-transform">
                Daily profit &amp; specs <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
