import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';
import {LANGUAGES} from './src/data/languages';
import {getLocaleCopy} from './src/data/translations';

const BASE_URL = 'https://www.hashforgelab.co.uk/';
const RTL_LANGS = new Set(['ar', 'ur', 'fa', 'he']);

const SECTION_PAGES: Array<{
  slug: string;
  title: string;
  desc: string;
  heading: string;
}> = [
  {
    slug: 'calculator',
    title: 'Crypto Mining Electricity Cost & kWh Calculator | Hashforge Lab',
    desc: 'Calculate physical ASIC and GPU crypto mining electricity bills, kWh consumption, and thermal BTU output vs. 0W browser simulation.',
    heading: 'Crypto Mining Electricity Cost & kWh Calculator',
  },
  {
    slug: 'algorithms',
    title: 'Proof-of-Work Algorithms: SHA-256, Scrypt, kHeavyHash & RandomX | Hashforge Lab',
    desc: 'Technical encyclopedia of cryptocurrency consensus and hashing algorithms: Bitcoin SHA-256, Dogecoin Scrypt, Kaspa GHOSTDAG, and Monero RandomX.',
    heading: 'Proof-of-Work Hashing Algorithms Technical Reference',
  },
  {
    slug: 'guides',
    title: 'How Proof-of-Work Mining Works: ASIC vs. Cloud vs. Browser Sim | Hashforge Lab',
    desc: 'Peer-reviewed blockchain guides explaining 80-byte block headers, nonces, difficulty adjustments, and hardware vs. cloud mining risks.',
    heading: 'How Proof-of-Work Mining Works: Complete Guides',
  },
  {
    slug: 'predictions',
    title: 'Top 20 Crypto 1-Minute Momentum Signals (RSI, EMA, Orderbook) | Hashforge Lab',
    desc: 'Real-time 60-second cryptocurrency technical momentum monitor tracking RSI(14), EMA crossovers, and orderbook buy walls across the top 20 coins.',
    heading: 'Top 20 Cryptocurrency 1-Minute Momentum Signals',
  },
  {
    slug: 'faq',
    title: 'Crypto Mining Simulator FAQ & AEO Knowledge Base | Hashforge Lab',
    desc: 'Verified answers on zero-load browser mining safety, supported PoW algorithms, 1-minute technical indicators, and 42-language accessibility.',
    heading: 'Frequently Asked Questions – Hashforge Lab',
  },
  {
    slug: 'editorial-policy',
    title: 'Editorial Policy, Fact-Checking & E-E-A-T Governance | Hashforge Lab',
    desc: 'Read the Hashforge Lab editorial standards, cryptographic whitepaper verification process, UK GDPR privacy policy, and terms of use.',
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

  // Inject single raw static <link rel="canonical"> right before hreflang block
  if (/<link\s+rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${safeCanonical}" />`,
    );
  } else {
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"/i,
      `<link rel="canonical" href="${safeCanonical}" />\n    <link rel="alternate" hreflang="x-default"`,
    );
  }

  // Inject semantic static fallback inside #root (replaced cleanly when React mounts)
  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${opts.prerenderBodyHtml}</div>`,
  );

  return html;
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

      // 1. Ensure dist/index.html has raw static root canonical + semantic shell
      const rootHtml = injectStaticSeo(rawIndexHtml, {
        langAttr: 'en',
        canonicalUrl: BASE_URL,
        title: enCopy.pageTitle,
        description: enCopy.metaDescription,
        prerenderBodyHtml: `<main style="max-width:960px;margin:0 auto;padding:32px 16px;font-family:Inter,sans-serif;color:#e5e7eb"><h1>${escapeHtml(enCopy.heroTitlePrefix)} ${escapeHtml(enCopy.heroTitleHighlight)}</h1><p>${escapeHtml(enCopy.heroDescription)}</p></main>`,
      });
      fs.writeFileSync(indexPath, rootHtml, 'utf-8');

      // 2. Generate 41 static pre-rendered locale HTML files in dist/locales/{code}.html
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

      // 3. Generate 6 static pre-rendered section HTML files in dist/sections/{slug}.html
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
