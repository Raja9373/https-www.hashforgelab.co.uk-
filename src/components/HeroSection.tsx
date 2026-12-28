import React from 'react';
import { Play, ShieldCheck, Cpu, Flame, CheckCircle, Globe2 } from 'lucide-react';
import { Language, LANGUAGES } from '../data/languages';
import { getLocaleCopy } from '../data/translations';
import { HOMEPAGE_SEO } from '../data/miningLabSeo';

interface HeroSectionProps {
  currentLang: Language;
  onSelectLang: (lang: Language) => void;
  onStartMining: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentLang,
  onSelectLang,
  onStartMining
}) => {
  const copy = getLocaleCopy(currentLang.code, currentLang.nativeName, currentLang.slogan);

  return (
    <section className="relative pt-10 sm:pt-14 pb-16 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#060a14] via-[#081124] to-[#060a14]">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#00ff88]/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-[#00d4ff]/10 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto text-center">
        
        {/* Top Notification Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-[#00ff88]/30 shadow-[0_0_20px_rgba(0,255,136,0.15)] mb-6 animate-pulse">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00ff88] shadow-[0_0_8px_#00ff88]" />
          <span className="text-xs font-mono font-bold tracking-wide text-[#00ff88]">
            {copy.networkBadge}
          </span>
        </div>

        {/* Main Title */}
        <h1 className="font-orbitron text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-4">
          {copy.heroTitlePrefix} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] via-[#00d4ff] to-[#8a2be2] drop-shadow-[0_0_35px_rgba(0,255,136,0.5)]">
            {copy.heroTitleHighlight}
          </span>
        </h1>

        {/* Quick Answer Box (Directly below H1) */}
        <div className="quick-answer-box" role="region" aria-label="Quick Answer">
          <p>
            <strong>Quick Answer:</strong>{' '}
            {HOMEPAGE_SEO.quickAnswer.replace(/^Quick Answer:\s*/, '')}
          </p>
        </div>

        {/* Slogan in Selected Language */}
        <div className="mb-4">
          <p className="text-sm sm:text-base font-semibold text-[#00d4ff] flex items-center justify-center gap-2">
            <span>{currentLang.flag}</span>
            <span>{currentLang.slogan}</span>
          </p>
        </div>

        {/* Description */}
        <p className="text-gray-300 max-w-3xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed mb-6">
          ⚡ {copy.heroDescription}
          <br />
          <strong className="text-[#00ff88] font-semibold">
            www.hashforgelab.co.uk
          </strong>
        </p>

        {/* 42 Languages Quick Selector Bar (Crawlable hreflang links) */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 mb-2 font-mono">
            <Globe2 className="w-3.5 h-3.5 text-[#00ff88]" />
            <span>42 GLOBAL LOCALIZATIONS (CLICK TO SWITCH):</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {LANGUAGES.slice(0, 14).map((lang) => {
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    try {
                      localStorage.setItem('hashforge_lang', lang.code);
                    } catch {}
                    onSelectLang(lang);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                    currentLang.code === lang.code
                      ? 'bg-[#00ff88] text-black font-bold shadow-[0_0_15px_rgba(0,255,136,0.6)] scale-105'
                      : 'bg-white/[0.06] hover:bg-white/[0.12] text-gray-300 hover:text-white border border-white/10 hover:border-[#00ff88]/40'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.nativeName}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('lang-dropdown-trigger');
                el?.click();
              }}
              className="px-3 py-1.5 rounded-full text-xs bg-white/[0.06] hover:bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/30 font-semibold cursor-pointer"
            >
              +28 more languages...
            </button>
          </div>
        </div>

        {/* Verified Platform Highlights (No Synthetic Counters) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
          <div className="bg-white/[0.05] border border-white/10 hover:border-[#00ff88]/30 rounded-2xl p-5 backdrop-blur-lg transition-all">
            <span className="font-orbitron font-extrabold text-2xl sm:text-3xl text-[#00ff88] block mb-1 tabular-nums">
              7 Tools
            </span>
            <span className="text-xs text-gray-400 font-medium">Client-Side Mining Calculators</span>
          </div>

          <div className="bg-white/[0.05] border border-white/10 hover:border-[#00d4ff]/30 rounded-2xl p-5 backdrop-blur-lg transition-all">
            <span className="font-orbitron font-extrabold text-2xl sm:text-3xl text-[#00d4ff] block mb-1 tabular-nums">
              8 Rigs
            </span>
            <span className="text-xs text-gray-400 font-medium">2026 ASIC, GPU &amp; CPU Benchmarks</span>
          </div>

          <div className="bg-white/[0.05] border border-white/10 hover:border-[#8a2be2]/30 rounded-2xl p-5 backdrop-blur-lg transition-all">
            <span className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white block mb-1 tabular-nums">
              0 Watts
            </span>
            <span className="text-xs text-gray-400 font-medium">Browser Simulation · No Hardware Load</span>
          </div>
        </div>

        {/* Big Start Button */}
        <div className="mb-6 flex flex-col items-center">
          <button
            id="start-mining-hero-btn"
            onClick={onStartMining}
            className="group relative inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-4 sm:py-5 rounded-full font-orbitron font-black text-lg sm:text-xl text-black bg-gradient-to-r from-[#00ff88] via-[#00d4ff] to-[#00ff88] bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-[0_0_40px_rgba(0,255,136,0.5)] hover:shadow-[0_0_65px_rgba(0,255,136,0.85)] hover:scale-105 cursor-pointer"
          >
            <Play className="w-6 h-6 fill-black group-hover:translate-x-1 transition-transform" />
            <span>{copy.ctaStartMining}</span>
          </button>
          
          <p className="mt-3 text-xs sm:text-sm text-gray-400 flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-1 text-[#00ff88]">
              <CheckCircle className="w-3.5 h-3.5" /> {copy.ctaNoWallet}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-[#00d4ff]">
              <ShieldCheck className="w-3.5 h-3.5" /> {copy.ctaZeroInvestment}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-purple-300">
              <Cpu className="w-3.5 h-3.5" /> {copy.ctaZeroLoad}
            </span>
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto mb-8 text-left">
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
            <div className="text-[#00ff88] font-bold text-xs font-orbitron mb-1 flex items-center gap-1.5">
              <Cpu className="w-4 h-4" /> {copy.feat1Title}
            </div>
            <p className="text-[11px] text-gray-400 leading-snug">
              {copy.feat1Desc}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
            <div className="text-[#00d4ff] font-bold text-xs font-orbitron mb-1 flex items-center gap-1.5">
              <Flame className="w-4 h-4" /> {copy.feat2Title}
            </div>
            <p className="text-[11px] text-gray-400 leading-snug">
              {copy.feat2Desc}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
            <div className="text-purple-400 font-bold text-xs font-orbitron mb-1 flex items-center gap-1.5">
              <Globe2 className="w-4 h-4" /> {copy.feat3Title}
            </div>
            <p className="text-[11px] text-gray-400 leading-snug">
              {copy.feat3Desc}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
            <div className="text-yellow-400 font-bold text-xs font-orbitron mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> {copy.feat4Title}
            </div>
            <p className="text-[11px] text-gray-400 leading-snug">
              {copy.feat4Desc}
            </p>
          </div>
        </div>

        {/* Clean Contextual Internal Navigation Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#00ff88]/[0.04] border border-dashed border-[#00ff88]/30 max-w-4xl mx-auto text-xs text-gray-300 text-left leading-relaxed">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-white font-mono">
              Jump to Verified Mining Tools &amp; Guides:
            </strong>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <a href="/calculators/bitcoin-mining-profitability" className="text-[#00ff88] hover:underline">
                UK BTC Calculator →
              </a>
              <a href="/calculators/mining-electricity-cost" className="text-[#00d4ff] hover:underline">
                Break-Even kWh →
              </a>
              <a href="#algorithm-research-hub" className="text-purple-300 hover:underline">
                SHA-256 &amp; Algo Specs →
              </a>
              <a href="#mining-lab-faq" className="text-[#00ff88] hover:underline">
                2026 FAQ →
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
