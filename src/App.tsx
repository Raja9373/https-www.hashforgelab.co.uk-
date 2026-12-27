/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MiningConsole } from './components/MiningConsole';
import { EducationalFaq } from './components/EducationalFaq';
import { ShareEarnModal } from './components/ShareEarnModal';
import { AuditStatusModal } from './components/AuditStatusModal';
import { VirtualHardwareHealth } from './components/VirtualHardwareHealth';
import { LiveMiningFeed } from './components/LiveMiningFeed';
import { GlobalMiningPayoutToast } from './components/GlobalMiningPayoutToast';
import { CryptoMinutePredictions } from './components/CryptoMinutePredictions';
import { MiningEnergyCalculator } from './components/MiningEnergyCalculator';
import { ContentAuthorityHub } from './components/ContentAuthorityHub';
import { TrustGovernanceSection, TrustTabId } from './components/TrustGovernanceSection';
import { Footer } from './components/Footer';
import { ProgrammaticHubDirectory } from './components/ProgrammaticHubDirectory';
import { CalculatorPageView } from './components/CalculatorPageView';
import { HardwareBenchmarkView } from './components/HardwareBenchmarkView';
import { TrendingMiningBlock } from './components/TrendingMiningBlock';
import { MiningLabFaq } from './components/MiningLabFaq';
import { MINING_LAB_FAQS } from './data/miningLabSeo';
import { LANGUAGES, Language } from './data/languages';
import { getLocaleCopy } from './data/translations';
import { CALCULATOR_BY_SLUG, CalculatorPageConfig } from './data/calculators';
import { HARDWARE_BY_SLUG, HardwareBenchmarkConfig } from './data/hardware';
import { ArrowLeft, Zap, ShieldCheck, ChevronRight } from 'lucide-react';

const CANONICAL_ORIGIN = 'https://www.hashforgelab.co.uk';

function normalizePathname(raw: string): string {
  const cleaned = raw.replace(/\/index\.html$/i, '').replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function resolveRoute(pathname: string):
  | { type: 'home' }
  | { type: 'calculator'; config: CalculatorPageConfig }
  | { type: 'hardware'; config: HardwareBenchmarkConfig } {
  const norm = normalizePathname(pathname);
  if (norm.startsWith('/calculators/')) {
    const slug = norm.slice('/calculators/'.length);
    const calc = CALCULATOR_BY_SLUG[slug];
    if (calc) return { type: 'calculator', config: calc };
  }
  if (norm.startsWith('/hardware/')) {
    const slug = norm.slice('/hardware/'.length);
    const hw = HARDWARE_BY_SLUG[slug];
    if (hw) return { type: 'hardware', config: hw };
  }
  return { type: 'home' };
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [currentLang, setCurrentLang] = useState<Language>(LANGUAGES[0]);
  const [isMiningView, setIsMiningView] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [onlineMiners, setOnlineMiners] = useState<number>(1284902);
  const [totalMinedUsd] = useState<number>(4200000);
  const [activeTrustTab, setActiveTrustTab] = useState<TrustTabId>('about');
  const [activeSectionParam, setActiveSectionParam] = useState<string | null>(null);

  const activeRoute = resolveRoute(currentPath);

  // Navigate to any clean path (/calculators/..., /hardware/..., /)
  const handleNavigatePath = useCallback((targetPath: string) => {
    const norm = normalizePathname(targetPath);
    setCurrentPath(norm);
    setIsMiningView(false);
    setActiveSectionParam(null);
    try {
      if (norm !== normalizePathname(window.location.pathname) || window.location.search) {
        window.history.pushState({}, '', norm);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      // ignore
    }
  }, []);

  // Listen to browser Back/Forward buttons
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
      setIsMiningView(window.location.hash === '#simulator');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Read ?lang= and ?section= URL search parameters & hash route on initial load
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const langParam = params.get('lang');
      const storedLang = (() => {
        try {
          return localStorage.getItem('hashforge_lang');
        } catch {
          return null;
        }
      })();
      const resolvedLangCode = langParam || storedLang;
      if (resolvedLangCode) {
        const matched = LANGUAGES.find((l) => l.code.toLowerCase() === resolvedLangCode.toLowerCase());
        if (matched) {
          setCurrentLang(matched);
        }
      }

      const sectionParam = params.get('section');
      if (sectionParam) {
        setActiveSectionParam(sectionParam);
        const sectionToDomId: Record<string, string> = {
          calculator: 'mining-calculator',
          algorithms: 'algorithm-research-hub',
          guides: 'authority-guides',
          predictions: 'crypto-minute-predictions',
          faq: 'faq-knowledge-base',
          'editorial-policy': 'trust-governance-center'
        };
        if (sectionParam === 'editorial-policy') {
          setActiveTrustTab('editorial');
        }
        const targetDomId = sectionToDomId[sectionParam];
        if (targetDomId) {
          setTimeout(() => {
            document.getElementById(targetDomId)?.scrollIntoView({ behavior: 'smooth' });
          }, 150);
        }
      }

      if (window.location.hash === '#simulator') {
        setIsMiningView(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // Unified handler to switch language via localStorage without creating ?lang= duplicate URLs
  const handleSelectLanguage = (lang: Language) => {
    setCurrentLang(lang);
    setActiveSectionParam(null);
    setCurrentPath('/');
    try {
      localStorage.setItem('hashforge_lang', lang.code);
      if (window.location.search || window.location.pathname !== '/') {
        window.history.replaceState({}, '', `${window.location.origin}/`);
      }
    } catch {
      // ignore
    }
  };

  // Synchronize HTML document attributes, canonical URLs, and per-route SoftwareApplication + FAQPage JSON-LD
  useEffect(() => {
    try {
      const bcp47Lang =
        activeRoute.type !== 'home'
          ? 'en'
          : currentLang.code === 'ng'
          ? 'en-NG'
          : currentLang.code;
      document.documentElement.lang = bcp47Lang;

      const sectionMetaMap: Record<string, { title: string; desc: string }> = {
        calculator: {
          title: 'Crypto Mining Electricity Cost & kWh Calculator | HashForge Lab',
          desc: 'Calculate physical ASIC and GPU crypto mining electricity bills, kWh consumption, and thermal BTU output vs. 0W browser simulation.'
        },
        algorithms: {
          title: 'Proof-of-Work Algorithms: SHA-256, Scrypt, kHeavyHash & RandomX | HashForge Lab',
          desc: 'Technical encyclopedia of cryptocurrency consensus and hashing algorithms: Bitcoin SHA-256, Dogecoin Scrypt, Kaspa GHOSTDAG, and Monero RandomX.'
        },
        guides: {
          title: 'How Proof-of-Work Mining Works: ASIC vs. Cloud vs. Browser Sim | HashForge Lab',
          desc: 'Peer-reviewed blockchain guides explaining 80-byte block headers, nonces, difficulty adjustments, and hardware vs. cloud mining risks.'
        },
        predictions: {
          title: 'Top 20 Crypto 1-Minute Momentum Signals (RSI, EMA, Orderbook) | HashForge Lab',
          desc: 'Real-time 60-second cryptocurrency technical momentum monitor tracking RSI(14), EMA crossovers, and orderbook buy walls across the top 20 coins.'
        },
        faq: {
          title: 'Crypto Mining Simulator FAQ & AEO Knowledge Base | HashForge Lab',
          desc: 'Verified answers on zero-load browser mining safety, supported PoW algorithms, 1-minute technical indicators, and 42-language accessibility.'
        },
        'editorial-policy': {
          title: 'Editorial Policy, Fact-Checking & E-E-A-T Governance | HashForge Lab',
          desc: 'Read the HashForge Lab editorial standards, cryptographic whitepaper verification process, UK GDPR privacy policy, and terms of use.'
        }
      };

      const localeCopy = getLocaleCopy(currentLang.code, currentLang.nativeName, currentLang.slogan);
      let pageTitle = localeCopy.pageTitle;
      let pageDesc = localeCopy.metaDescription;
      let canonicalHref = `${CANONICAL_ORIGIN}/`;
      let routeJsonLd: object | null = null;

      if (activeRoute.type === 'calculator') {
        const c = activeRoute.config;
        pageTitle = c.title;
        pageDesc = c.metaDescription;
        canonicalHref = `${CANONICAL_ORIGIN}${c.path}`;
        routeJsonLd = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'SoftwareApplication',
              name: c.title,
              url: canonicalHref,
              applicationCategory: 'FinanceApplication',
              operatingSystem: 'All (Web Browser)',
              description: c.metaDescription,
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD'
              }
            },
            {
              '@type': 'FAQPage',
              mainEntity: c.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer
                }
              }))
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'HashForge Lab', item: `${CANONICAL_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: c.shortName, item: canonicalHref }
              ]
            }
          ]
        };
      } else if (activeRoute.type === 'hardware') {
        const h = activeRoute.config;
        pageTitle = h.title;
        pageDesc = h.metaDescription;
        canonicalHref = `${CANONICAL_ORIGIN}${h.path}`;
        routeJsonLd = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'SoftwareApplication',
              name: h.title,
              url: canonicalHref,
              applicationCategory: 'FinanceApplication',
              operatingSystem: 'All (Web Browser)',
              description: h.metaDescription,
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD'
              }
            },
            {
              '@type': 'FAQPage',
              mainEntity: h.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer
                }
              }))
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'HashForge Lab', item: `${CANONICAL_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: `${h.name} Benchmark`, item: canonicalHref }
              ]
            }
          ]
        };
      } else if (activeSectionParam && sectionMetaMap[activeSectionParam] && currentLang.code === 'en') {
        pageTitle = sectionMetaMap[activeSectionParam].title;
        pageDesc = sectionMetaMap[activeSectionParam].desc;
        canonicalHref = `${CANONICAL_ORIGIN}/?section=${activeSectionParam}`;
      }

      document.title = pageTitle;

      const metaUpdates: Array<[string, string]> = [
        ['meta[name="description"]', pageDesc],
        ['meta[property="og:title"]', pageTitle],
        ['meta[property="og:description"]', pageDesc],
        ['meta[property="og:url"]', canonicalHref],
        ['meta[name="twitter:title"]', pageTitle],
        ['meta[name="twitter:description"]', pageDesc]
      ];

      metaUpdates.forEach(([selector, value]) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute('content', value);
      });

      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalHref);

      // Update or remove route-specific SoftwareApplication + FAQPage JSON-LD
      const existingRouteLd = document.getElementById('route-jsonld');
      const homeFaqLd = document.getElementById('mining-lab-faq-jsonld');
      if (routeJsonLd) {
        if (homeFaqLd) {
          homeFaqLd.remove();
        }
        const scriptEl = existingRouteLd ?? document.createElement('script');
        scriptEl.id = 'route-jsonld';
        scriptEl.setAttribute('type', 'application/ld+json');
        scriptEl.textContent = JSON.stringify(routeJsonLd);
        if (!existingRouteLd) {
          document.head.appendChild(scriptEl);
        }
      } else {
        if (existingRouteLd) {
          existingRouteLd.remove();
        }
        if (!homeFaqLd && activeRoute.type === 'home' && !activeSectionParam) {
          const faqScript = document.createElement('script');
          faqScript.id = 'mining-lab-faq-jsonld';
          faqScript.setAttribute('type', 'application/ld+json');
          faqScript.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: MINING_LAB_FAQS.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer
              }
            }))
          });
          document.head.appendChild(faqScript);
        }
      }
    } catch {
      // ignore
    }
  }, [activeRoute, currentLang, activeSectionParam]);

  // Fluctuating real-time online miner counter
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineMiners((prev) => prev + Math.floor(Math.random() * 9 - 4));
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleStartMining = () => {
    if (currentPath !== '/') {
      setCurrentPath('/');
      try {
        window.history.pushState({}, '', '/#simulator');
      } catch {
        // ignore
      }
    }
    setIsMiningView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHero = () => {
    handleNavigatePath('/');
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'simulator') {
      handleStartMining();
      return;
    }
    if (currentPath !== '/' || isMiningView) {
      setCurrentPath('/');
      setIsMiningView(false);
      try {
        window.history.pushState({}, '', '/');
      } catch {
        // ignore
      }
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateSectionQuery = useCallback((section: string) => {
    const sectionToDomId: Record<string, string> = {
      calculator: 'mining-calculator',
      algorithms: 'algorithm-research-hub',
      guides: 'authority-guides',
      predictions: 'crypto-minute-predictions',
      faq: 'faq-knowledge-base',
      'editorial-policy': 'trust-governance-center'
    };
    setCurrentPath('/');
    setIsMiningView(false);
    setActiveSectionParam(section);
    if (section === 'editorial-policy') {
      setActiveTrustTab('editorial');
    }
    try {
      const targetUrl = `${window.location.origin}/?section=${encodeURIComponent(section)}`;
      window.history.pushState({}, '', targetUrl);
    } catch {
      // ignore
    }
    const domId = sectionToDomId[section];
    if (domId) {
      setTimeout(() => {
        document.getElementById(domId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#060a14] text-white flex flex-col selection:bg-[#00ff88] selection:text-black">
      {/* Top Navigation */}
      <Navbar
        currentLang={currentLang}
        onSelectLang={handleSelectLanguage}
        isMining={isMiningView}
        totalUsd={24.85}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        onOpenAuditModal={() => setIsAuditModalOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onNavigatePath={handleNavigatePath}
      />

      {/* Live Mining Feed Worldwide Ticker */}
      <div className="pt-16">
        <LiveMiningFeed />
      </div>

      {/* Semantic Breadcrumb Navigation Bar */}
      <nav
        aria-label="Breadcrumb"
        className="bg-[#050811] border-b border-white/10 py-2 px-4 sm:px-6 text-[11px] font-mono text-gray-400"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <ol
            itemScope
            itemType="https://schema.org/BreadcrumbList"
            className="flex flex-wrap items-center gap-1.5"
          >
            <li
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
              className="flex items-center gap-1"
            >
              <a
                itemProp="item"
                href={`${CANONICAL_ORIGIN}/`}
                onClick={(e) => {
                  e.preventDefault();
                  handleBackToHero();
                }}
                className="text-gray-300 hover:text-[#00ff88] transition-colors"
              >
                <span itemProp="name">HashForge Lab</span>
              </a>
              <meta itemProp="position" content="1" />
            </li>

            <ChevronRight className="w-3 h-3 text-gray-600" />

            <li
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
              className="flex items-center gap-1"
            >
              {activeRoute.type === 'calculator' ? (
                <a
                  itemProp="item"
                  href={`${CANONICAL_ORIGIN}${activeRoute.config.path}`}
                  onClick={(e) => e.preventDefault()}
                  className="text-[#00ff88] font-semibold"
                >
                  <span itemProp="name">{activeRoute.config.shortName}</span>
                </a>
              ) : activeRoute.type === 'hardware' ? (
                <a
                  itemProp="item"
                  href={`${CANONICAL_ORIGIN}${activeRoute.config.path}`}
                  onClick={(e) => e.preventDefault()}
                  className="text-[#00d4ff] font-semibold"
                >
                  <span itemProp="name">{activeRoute.config.name} Benchmark</span>
                </a>
              ) : (
                <a
                  itemProp="item"
                  href={isMiningView ? `${CANONICAL_ORIGIN}/#simulator` : `${CANONICAL_ORIGIN}/#calculators-hardware-directory`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (!isMiningView) handleStartMining();
                  }}
                  className="text-[#00ff88] font-semibold hover:underline"
                >
                  <span itemProp="name">
                    {isMiningView ? 'Worldwide Mining Console' : 'Profitability Calculators & Mining Lab'}
                  </span>
                </a>
              )}
              <meta itemProp="position" content="2" />
            </li>

            {activeRoute.type === 'home' && currentLang.code !== 'en' && (
              <>
                <ChevronRight className="w-3 h-3 text-gray-600" />
                <li className="text-[#00d4ff]">
                  {currentLang.flag} {currentLang.name} ({currentLang.code === 'ng' ? 'en-NG' : currentLang.code})
                </li>
              </>
            )}
          </ol>

          <div className="hidden md:flex items-center gap-3 text-[11px]">
            <a
              href="/calculators/bitcoin-mining-profitability"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePath('/calculators/bitcoin-mining-profitability');
              }}
              className="hover:text-white transition-colors"
            >
              BTC Calc
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/calculators/kaspa-mining-calculator"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePath('/calculators/kaspa-mining-calculator');
              }}
              className="hover:text-white transition-colors"
            >
              Kaspa Calc
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/calculators/hashrate-converter"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePath('/calculators/hashrate-converter');
              }}
              className="hover:text-white transition-colors"
            >
              Hashrate Converter
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/hardware/antminer-s21-pro"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePath('/hardware/antminer-s21-pro');
              }}
              className="hover:text-white transition-colors"
            >
              S21 Pro
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/hardware/bitaxe-gamma"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePath('/hardware/bitaxe-gamma');
              }}
              className="hover:text-white transition-colors"
            >
              Bitaxe Gamma
            </a>
          </div>
        </div>
      </nav>

      {/* Main View Area */}
      <main className="flex-grow">
        {activeRoute.type === 'calculator' ? (
          <CalculatorPageView
            config={activeRoute.config}
            onNavigatePath={handleNavigatePath}
            onLaunchSimulator={handleStartMining}
          />
        ) : activeRoute.type === 'hardware' ? (
          <HardwareBenchmarkView
            hardware={activeRoute.config}
            onNavigatePath={handleNavigatePath}
            onLaunchSimulator={handleStartMining}
          />
        ) : !isMiningView ? (
          <div>
            <HeroSection
              currentLang={currentLang}
              onSelectLang={handleSelectLanguage}
              onStartMining={handleStartMining}
              onlineMiners={onlineMiners}
              totalMinedUsd={totalMinedUsd}
            />

            {/* Trending in Mining Lab Internal Links */}
            <TrendingMiningBlock
              onNavigatePath={handleNavigatePath}
              onNavigateSectionQuery={handleNavigateSectionQuery}
            />

            {/* Prominent Crawlable Programmatic Calculators & Hardware Benchmarks Directory */}
            <ProgrammaticHubDirectory onNavigatePath={handleNavigatePath} />

            {/* SEO • GEO • AEO Live Audit Indicator Banner */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-8">
              <div
                onClick={() => setIsAuditModalOpen(true)}
                className="group cursor-pointer p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-[#00ff88]/10 via-[#00d4ff]/10 to-purple-500/10 border border-[#00ff88]/30 hover:border-[#00ff88]/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#00ff88]/20 flex items-center justify-center text-[#00ff88] shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-orbitron font-bold text-xs text-white">
                        SEO, SEARCH INTENT &amp; GSC READINESS CENTER
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400">
                      Canonical www unified, 15 pre-rendered Calculator &amp; Hardware pages, 42 BCP-47 Hreflangs, SoftwareApplication + FAQPage JSON-LD verified.
                    </p>
                  </div>
                </div>

                <span className="text-xs font-orbitron font-bold text-[#00ff88] group-hover:underline flex items-center gap-1">
                  OPEN SEO COMMAND CENTER →
                </span>
              </div>
            </div>

            {/* Quick-start embedded simulator anchor */}
            <div id="simulator" className="max-w-5xl mx-auto px-4 sm:px-6 mb-12">
              <div className="bg-gradient-to-r from-white/[0.06] to-white/[0.02] border border-[#00ff88]/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_0_30px_rgba(0,255,136,0.1)]">
                <div>
                  <span className="text-[#00ff88] font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <Zap className="w-4 h-4" /> ZERO HARDWARE LOAD GUARANTEE
                  </span>
                  <h2 className="font-orbitron font-extrabold text-xl sm:text-2xl text-white">
                    Ready to launch your virtual mining node?
                  </h2>
                  <p className="text-gray-300 text-xs sm:text-sm mt-1 max-w-lg">
                    Experience real-time SHA-256 block difficulty resolution, live share confirmation, overclocking multipliers, and multi-coin simulated rewards.
                  </p>
                </div>

                <button
                  id="launch-node-cta"
                  onClick={handleStartMining}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-black font-orbitron font-black text-sm tracking-wide shadow-[0_0_25px_rgba(0,255,136,0.4)] hover:shadow-[0_0_40px_rgba(0,255,136,0.7)] hover:scale-105 transition-all cursor-pointer whitespace-nowrap"
                >
                  ▶ LAUNCH CONSOLE
                </button>
              </div>
            </div>

            {/* Interactive PoW Mining Energy & Profitability Comparison Calculator */}
            <MiningEnergyCalculator onLaunchSimulator={handleStartMining} />

            {/* Real-time 1-Minute Crypto Price Prediction Engine (Top 20 Coins) */}
            <CryptoMinutePredictions onSelectCoinForMining={() => handleStartMining()} />

            {/* Programmatic Algorithm Research Hub & Pillar Guides */}
            <ContentAuthorityHub
              onLaunchSimulator={handleStartMining}
              onNavigateSection={handleNavigateSection}
            />

            {/* Virtual Hardware Health Safety Showcase on Homepage */}
            <div id="hardware-health" className="max-w-5xl mx-auto px-4 sm:px-6 mb-12">
              <VirtualHardwareHealth isMining={false} />
            </div>

            {/* Free Miner & Mining Lab FAQ (2026) — Matches FAQPage JSON-LD word-for-word */}
            <MiningLabFaq />

            {/* AEO Structured FAQ Knowledge Base */}
            <EducationalFaq currentLang={currentLang} />

            {/* E-E-A-T Trust, Editorial Policy, Privacy Policy, Terms & Contact Center */}
            <TrustGovernanceSection
              activeTab={activeTrustTab}
              onSelectTab={setActiveTrustTab}
            />
          </div>
        ) : (
          <div id="simulator" className="animate-in fade-in duration-300">
            {/* Back Button Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-2">
              <button
                id="back-to-home-btn"
                onClick={handleBackToHero}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-orbitron font-bold text-gray-200 hover:text-white transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#00ff88]" />
                <span>BACK TO OVERVIEW &amp; CALCULATORS</span>
              </button>
            </div>

            <MiningConsole
              onOpenShareModal={() => setIsShareModalOpen(true)}
              soundEnabled={soundEnabled}
            />

            {/* Interactive PoW Mining Energy Calculator in Console View */}
            <MiningEnergyCalculator onLaunchSimulator={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

            {/* Real-time 1-Minute Crypto Price Prediction Engine in Mining View */}
            <CryptoMinutePredictions />

            <EducationalFaq currentLang={currentLang} />

            <TrustGovernanceSection
              activeTab={activeTrustTab}
              onSelectTab={setActiveTrustTab}
            />
          </div>
        )}
      </main>

      {/* Share & Earn Monetag Modal */}
      <ShareEarnModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      {/* SEO, Search Intent & GSC Readiness Modal */}
      <AuditStatusModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        activeLanguageCode={currentLang.code}
      />

      {/* Real-time Global Mining Payout Notification */}
      <GlobalMiningPayoutToast />

      {/* Worldwide Footer */}
      <Footer
        onSelectLang={handleSelectLanguage}
        currentLang={currentLang}
        onSelectTrustTab={setActiveTrustTab}
        onStartMining={handleStartMining}
        onNavigatePath={handleNavigatePath}
      />
    </div>
  );
}
