import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';
import {LANGUAGES} from './src/data/languages';
import {getLocaleCopy} from './src/data/translations';
import {CALCULATOR_PAGES} from './src/data/calculators';
import {HARDWARE_BENCHMARKS} from './src/data/hardware';
import {HOMEPAGE_SEO, MINING_LAB_FAQS, TRENDING_MINING_LINKS} from './src/data/miningLabSeo';

const ORIGIN = 'https://www.hashforgelab.co.uk';
const BASE_URL = `${ORIGIN}/`;
const RTL_LANGS = new Set(['ar', 'ur', 'fa', 'he']);

const SECTION_PAGES: Array<{
  slug: string;
  title: string;
  desc: string;
  heading: string;
}> = [
  {
    slug: 'calculator',
    title: 'Crypto Mining Electricity Cost & kWh Calculator | HashForge Lab',
    desc: 'Calculate physical ASIC and GPU crypto mining electricity bills, kWh consumption, and thermal BTU output vs. 0W browser simulation.',
    heading: 'Crypto Mining Electricity Cost & kWh Calculator',
  },
  {
    slug: 'algorithms',
    title: 'Proof-of-Work Algorithms: SHA-256, Scrypt, kHeavyHash & RandomX | HashForge Lab',
    desc: 'Technical encyclopedia of cryptocurrency consensus and hashing algorithms: Bitcoin SHA-256, Dogecoin Scrypt, Kaspa GHOSTDAG, and Monero RandomX.',
    heading: 'Proof-of-Work Hashing Algorithms Technical Reference',
  },
  {
    slug: 'guides',
    title: 'How Proof-of-Work Mining Works: ASIC vs. Cloud vs. Browser Sim | HashForge Lab',
    desc: 'Peer-reviewed blockchain guides explaining 80-byte block headers, nonces, difficulty adjustments, and hardware vs. cloud mining risks.',
    heading: 'How Proof-of-Work Mining Works: Complete Guides',
  },
  {
    slug: 'predictions',
    title: 'Top 20 Crypto 1-Minute Momentum Signals (RSI, EMA, Orderbook) | HashForge Lab',
    desc: 'Real-time 60-second cryptocurrency technical momentum monitor tracking RSI(14), EMA crossovers, and orderbook buy walls across the top 20 coins.',
    heading: 'Top 20 Cryptocurrency 1-Minute Momentum Signals',
  },
  {
    slug: 'faq',
    title: 'Crypto Mining Simulator FAQ & AEO Knowledge Base | HashForge Lab',
    desc: 'Verified answers on zero-load browser mining safety, supported PoW algorithms, 1-minute technical indicators, and 42-language accessibility.',
    heading: 'Frequently Asked Questions – HashForge Lab',
  },
  {
    slug: 'editorial-policy',
    title: 'Editorial Policy, Fact-Checking & E-E-A-T Governance | HashForge Lab',
    desc: 'Read the HashForge Lab editorial standards, cryptographic whitepaper verification process, UK GDPR privacy policy, and terms of use.',
    heading: 'Editorial Policy, Privacy & Governance Center',
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectStaticSeo(
  baseHtml: string,
  opts: {
    langAttr: string;
    isRtl?: boolean;
    canonicalUrl: string;
    title: string;
    description: string;
    prerenderBodyHtml: string;
    stripHreflangs?: boolean;
    customJsonLd?: object;
  },
): string {
  const safeTitle = escapeHtml(opts.title);
  const safeDesc = escapeHtml(opts.description);
  const safeCanonical = escapeHtml(opts.canonicalUrl);
  const dirAttr = opts.isRtl ? ' dir="rtl"' : '';

  let html = baseHtml
    .replace(/<html\s+lang="[^"]*">/i, `<html lang="${opts.langAttr}"${dirAttr}>`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeCanonical}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    );

  // Strip homepage-only hreflang tags on standalone English calculator & hardware pages so Google doesn't cross-alternate them to /?lang=*
  if (opts.stripHreflangs) {
    html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>/gi, '');
  }

  // Inject single raw static <link rel="canonical">
  if (/<link\s+rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${safeCanonical}" />`,
    );
  } else if (/<link\s+rel="alternate"\s+hreflang="x-default"/i.test(html)) {
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"/i,
      `<link rel="canonical" href="${safeCanonical}" />\n    <link rel="alternate" hreflang="x-default"`,
    );
  } else {
    html = html.replace(
      /<meta\s+property="og:title"/i,
      `<link rel="canonical" href="${safeCanonical}" />\n    <meta property="og:title"`,
    );
  }

  // Replace generic homepage JSON-LD with tailored SoftwareApplication + FAQPage + BreadcrumbList JSON-LD on programmatic pages
  if (opts.customJsonLd) {
    const ldJsonStr = JSON.stringify(opts.customJsonLd);
    html = html
      .replace(
        /<script\s+id="mining-lab-faq-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/i,
        '',
      )
      .replace(
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script id="route-jsonld" type="application/ld+json">${ldJsonStr}</script>`,
      );
  } else if (opts.stripHreflangs) {
    html = html.replace(
      /<script\s+id="mining-lab-faq-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/i,
      '',
    );
  }

  // Inject full semantic initial DOM inside #root (replaced cleanly when React hydrates)
  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${opts.prerenderBodyHtml}</div>`,
  );

  return html;
}

function buildProgrammaticBodyShell(opts: {
  h1: string;
  description: string;
  metaLine: string;
  specs: Array<[string, string]>;
  formulaSummary: string;
  formulaEquation: string;
  riskNote: string;
  faqs: Array<{question: string; answer: string}>;
  relatedLinks: Array<{href: string; label: string}>;
}): string {
  const specsHtml = opts.specs
    .map(([k, v]) => `<li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</li>`)
    .join('');
  const faqsHtml = opts.faqs
    .map(
      (f) =>
        `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`,
    )
    .join('');
  const linksHtml = opts.relatedLinks
    .map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`)
    .join('');

  return [
    `<main style="max-width:1040px;margin:0 auto;padding:32px 16px;font-family:Inter,sans-serif;color:#e5e7eb">`,
    `<nav aria-label="Breadcrumb"><a href="/">HashForge Lab</a> &rsaquo; <span>${escapeHtml(opts.h1)}</span></nav>`,
    `<p>${escapeHtml(opts.metaLine)}</p>`,
    `<h1>${escapeHtml(opts.h1)}</h1>`,
    `<p>${escapeHtml(opts.description)}</p>`,
    `<section><h2>Baseline Specifications</h2><ul>${specsHtml}</ul></section>`,
    `<section><h2>How Profitability Is Calculated</h2><p>${escapeHtml(opts.formulaSummary)}</p><pre>${escapeHtml(opts.formulaEquation)}</pre><p>${escapeHtml(opts.riskNote)}</p></section>`,
    `<section><h2>Frequently Asked Questions</h2>${faqsHtml}</section>`,
    `<section><h2>Related Mining Calculators &amp; Hardware Benchmarks</h2><ul>${linksHtml}</ul></section>`,
    `</main>`,
  ].join('');
}

function seoPrerenderPlugin(): Plugin {
  return {
    name: 'hashforge-seo-prerender',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const rawIndexHtml = fs.readFileSync(indexPath, 'utf-8');
      const enCopy = getLocaleCopy('en', 'English', LANGUAGES[0].slogan);

      // 1. Ensure dist/index.html has raw static root canonical + crawlable HTML directory links to all 15 programmatic pages
      const calcDirLinks = CALCULATOR_PAGES.map(
        (c) => `<li><a href="${escapeHtml(c.path)}">${escapeHtml(c.title)}</a> — ${escapeHtml(c.directoryDescription)}</li>`,
      ).join('');
      const hwDirLinks = HARDWARE_BENCHMARKS.map(
        (h) => `<li><a href="${escapeHtml(h.path)}">${escapeHtml(h.name)} Benchmark (${escapeHtml(h.hashrate + ' ' + h.hashrateUnit)})</a> — ${escapeHtml(h.directoryDescription)}</li>`,
      ).join('');

      const trendingHtml = TRENDING_MINING_LINKS.map(
        (link) =>
          `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`,
      ).join('');
      const faqHtml = MINING_LAB_FAQS.map(
        (item) =>
          `<article><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></article>`,
      ).join('');

      const rootHtml = injectStaticSeo(rawIndexHtml, {
        langAttr: 'en',
        canonicalUrl: HOMEPAGE_SEO.canonical,
        title: HOMEPAGE_SEO.title,
        description: HOMEPAGE_SEO.description,
        prerenderBodyHtml: [
          `<main style="max-width:1040px;margin:0 auto;padding:32px 16px;font-family:Inter,sans-serif;color:#e5e7eb">`,
          `<h1>${escapeHtml(enCopy.heroTitlePrefix)} ${escapeHtml(enCopy.heroTitleHighlight)}</h1>`,
          `<div class="quick-answer-box" role="region" aria-label="Quick Answer"><p><strong>Quick Answer:</strong> ${escapeHtml(HOMEPAGE_SEO.quickAnswer.replace(/^Quick Answer:\s*/, ''))}</p></div>`,
          `<p>${escapeHtml(enCopy.heroDescription)}</p>`,
          `<aside class="trending-block" aria-label="Trending in Mining Lab"><h2>Trending in Mining Lab</h2><ul>${trendingHtml}</ul></aside>`,
          `<section><h2>Core Interactive Crypto Mining Calculators</h2><ul>${calcDirLinks}</ul></section>`,
          `<section><h2>ASIC, Home Miner, GPU &amp; CPU Hardware Benchmarks</h2><ul>${hwDirLinks}</ul></section>`,
          `<section id="mining-lab-faq" class="faq-section"><h2>${escapeHtml(HOMEPAGE_SEO.faqHeading)}</h2>${faqHtml}</section>`,
          `</main>`,
        ].join(''),
      });
      fs.writeFileSync(indexPath, rootHtml, 'utf-8');

      // 2. Generate 7 static pre-rendered calculator pages in dist/calculators/{slug}.html
      const calcDir = path.join(distDir, 'calculators');
      fs.mkdirSync(calcDir, {recursive: true});

      for (const calc of CALCULATOR_PAGES) {
        const canonicalUrl = `${ORIGIN}${calc.path}`;
        const customJsonLd = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'SoftwareApplication',
              name: calc.title,
              url: canonicalUrl,
              applicationCategory: 'FinanceApplication',
              operatingSystem: 'All (Web Browser)',
              description: calc.metaDescription,
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: calc.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer,
                },
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {'@type': 'ListItem', position: 1, name: 'HashForge Lab', item: BASE_URL},
                {'@type': 'ListItem', position: 2, name: calc.shortName, item: canonicalUrl},
              ],
            },
          ],
        };

        const bodyHtml = buildProgrammaticBodyShell({
          h1: calc.h1,
          description: calc.metaDescription,
          metaLine: `${calc.category} · ${calc.algorithm} · ${calc.baselineUpdated}`,
          specs: [
            ['Algorithm', calc.algorithm],
            ['Network Hashrate Baseline', calc.networkHashrateLabel],
            ['Network Difficulty Baseline', calc.networkDifficultyLabel],
            ['Block Reward', calc.blockRewardLabel],
            ['Regional Electricity Presets', '£0.24/kWh UK · $0.12/kWh US · €0.30/kWh EU · $0.06/kWh Hosting'],
          ],
          formulaSummary: calc.formulaBreakdown.summary,
          formulaEquation: calc.formulaBreakdown.equation,
          riskNote: calc.formulaBreakdown.riskNote,
          faqs: calc.faqs,
          relatedLinks: calc.relatedLinks,
        });

        const html = injectStaticSeo(rawIndexHtml, {
          langAttr: 'en',
          canonicalUrl,
          title: calc.title,
          description: calc.metaDescription,
          prerenderBodyHtml: bodyHtml,
          stripHreflangs: true,
          customJsonLd,
        });

        fs.writeFileSync(path.join(calcDir, `${calc.slug}.html`), html, 'utf-8');
      }

      // 3. Generate 8 static pre-rendered hardware benchmark pages in dist/hardware/{slug}.html
      const hwDir = path.join(distDir, 'hardware');
      fs.mkdirSync(hwDir, {recursive: true});

      for (const hw of HARDWARE_BENCHMARKS) {
        const canonicalUrl = `${ORIGIN}${hw.path}`;
        const customJsonLd = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'SoftwareApplication',
              name: hw.title,
              url: canonicalUrl,
              applicationCategory: 'FinanceApplication',
              operatingSystem: 'All (Web Browser)',
              description: hw.metaDescription,
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: hw.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer,
                },
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {'@type': 'ListItem', position: 1, name: 'HashForge Lab', item: BASE_URL},
                {'@type': 'ListItem', position: 2, name: `${hw.name} Benchmark`, item: canonicalUrl},
              ],
            },
          ],
        };

        const bodyHtml = buildProgrammaticBodyShell({
          h1: hw.h1,
          description: hw.overviewSummary,
          metaLine: `${hw.manufacturer} · ${hw.hardwareClass} · ${hw.algorithm}`,
          specs: [
            ['Hardware Model', hw.name],
            ['Algorithm', hw.algorithm],
            ['Rated Hashrate', `${hw.hashrate} ${hw.hashrateUnit}`],
            ['Wall Power Draw', `${hw.powerWatts} W`],
            ['Energy Efficiency', hw.efficiencyLabel],
            ['Noise Level', hw.noiseLevel],
            ['Cooling', hw.cooling],
            ['Power Interface', hw.voltage],
          ],
          formulaSummary: hw.formulaBreakdown.summary,
          formulaEquation: hw.formulaBreakdown.equation,
          riskNote: hw.formulaBreakdown.riskNote,
          faqs: hw.faqs,
          relatedLinks: hw.relatedLinks,
        });

        const html = injectStaticSeo(rawIndexHtml, {
          langAttr: 'en',
          canonicalUrl,
          title: hw.title,
          description: hw.metaDescription,
          prerenderBodyHtml: bodyHtml,
          stripHreflangs: true,
          customJsonLd,
        });

        fs.writeFileSync(path.join(hwDir, `${hw.slug}.html`), html, 'utf-8');
      }

      // 4. Generate 41 static pre-rendered locale HTML files in dist/locales/{code}.html
      const localesDir = path.join(distDir, 'locales');
      fs.mkdirSync(localesDir, {recursive: true});

      for (const lang of LANGUAGES) {
        if (lang.code === 'en') continue;
        const copy = getLocaleCopy(lang.code, lang.nativeName, lang.slogan);
        const bcp47 = lang.code === 'ng' ? 'en-NG' : lang.code;
        const canonicalUrl = `${BASE_URL}?lang=${encodeURIComponent(lang.code)}`;

        const bodyShell = [
          `<main style="max-width:960px;margin:0 auto;padding:32px 16px;font-family:Inter,sans-serif;color:#e5e7eb">`,
          `<p>${escapeHtml(copy.networkBadge)}</p>`,
          `<h1>${escapeHtml(copy.heroTitlePrefix)} ${escapeHtml(copy.heroTitleHighlight)}</h1>`,
          `<p>${escapeHtml(lang.slogan)}</p>`,
          `<p>${escapeHtml(copy.heroDescription)}</p>`,
          `<section><h2>${escapeHtml(copy.feat1Title)}</h2><p>${escapeHtml(copy.feat1Desc)}</p></section>`,
          `<section><h2>${escapeHtml(copy.feat2Title)}</h2><p>${escapeHtml(copy.feat2Desc)}</p></section>`,
          `<section><h2>${escapeHtml(copy.feat3Title)}</h2><p>${escapeHtml(copy.feat3Desc)}</p></section>`,
          `<section><h2>${escapeHtml(copy.feat4Title)}</h2><p>${escapeHtml(copy.feat4Desc)}</p></section>`,
          `<section><h2>${escapeHtml(copy.faqTitle)}</h2><p>${escapeHtml(copy.faqSubtitle)}</p></section>`,
          `</main>`,
        ].join('');

        const localizedHtml = injectStaticSeo(rawIndexHtml, {
          langAttr: bcp47,
          isRtl: RTL_LANGS.has(lang.code),
          canonicalUrl,
          title: copy.pageTitle,
          description: copy.metaDescription,
          prerenderBodyHtml: bodyShell,
        });

        fs.writeFileSync(path.join(localesDir, `${lang.code}.html`), localizedHtml, 'utf-8');
      }

      // 5. Generate 6 static pre-rendered section HTML files in dist/sections/{slug}.html
      const sectionsDir = path.join(distDir, 'sections');
      fs.mkdirSync(sectionsDir, {recursive: true});

      for (const sec of SECTION_PAGES) {
        const canonicalUrl = `${BASE_URL}?section=${encodeURIComponent(sec.slug)}`;
        const bodyShell = `<main style="max-width:960px;margin:0 auto;padding:32px 16px;font-family:Inter,sans-serif;color:#e5e7eb"><h1>${escapeHtml(sec.heading)}</h1><p>${escapeHtml(sec.desc)}</p></main>`;

        const sectionHtml = injectStaticSeo(rawIndexHtml, {
          langAttr: 'en',
          canonicalUrl,
          title: sec.title,
          description: sec.desc,
          prerenderBodyHtml: bodyShell,
          stripHreflangs: true,
        });

        fs.writeFileSync(path.join(sectionsDir, `${sec.slug}.html`), sectionHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoPrerenderPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
