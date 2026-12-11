import React, { useState } from 'react';
import { ChevronDown, ArrowRight, Calculator, Cpu, AlertTriangle, BookOpen } from 'lucide-react';
import { FaqEntry, RelatedLink } from '../data/calculators';

interface ProgrammaticSeoFooterProps {
  subjectName: string;
  formulaBreakdown: {
    summary: string;
    equation: string;
    variables: Array<{ name: string; explanation: string }>;
    riskNote: string;
  };
  faqs: FaqEntry[];
  relatedLinks: RelatedLink[];
  onNavigatePath: (path: string) => void;
  onLaunchSimulator: () => void;
}

export const ProgrammaticSeoFooter: React.FC<ProgrammaticSeoFooterProps> = ({
  subjectName,
  formulaBreakdown,
  faqs,
  relatedLinks,
  onNavigatePath,
  onLaunchSimulator
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="space-y-12 mt-12">
      {/* 1. How Profitability Is Calculated + Formula Breakdown */}
      <section
        aria-labelledby="formula-breakdown-heading"
        className="border-t border-white/10 pt-10"
      >
        <div className="flex items-center gap-2 text-xs text-[#00ff88] font-mono mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Methodology &amp; Formula Reference</span>
        </div>
        <h2
          id="formula-breakdown-heading"
          className="font-orbitron font-bold text-xl sm:text-2xl text-white mb-3"
        >
          How {subjectName} Profitability Is Calculated
        </h2>
        <p className="text-sm text-gray-300 leading-relaxed max-w-3xl mb-6">
          {formulaBreakdown.summary}
        </p>

        {/* Formula Block */}
        <div className="rounded-xl bg-[#0b1326] border border-white/10 p-4 sm:p-5 mb-6 overflow-x-auto">
          <div className="text-xs text-gray-400 font-mono mb-1.5">Core Equation</div>
          <code className="block font-mono text-xs sm:text-sm text-[#00ff88] leading-relaxed">
            {formulaBreakdown.equation}
          </code>
        </div>

        {/* Variable Explanations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {formulaBreakdown.variables.map((item) => (
            <div
              key={item.name}
              className="rounded-xl bg-white/[0.03] border border-white/10 p-4 sm:p-5"
            >
              <h3 className="font-semibold text-sm text-white mb-1.5">{item.name}</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{item.explanation}</p>
            </div>
          ))}
        </div>

        {/* Risk & Difficulty Note */}
        <div className="rounded-xl bg-amber-500/[0.07] border border-amber-400/25 p-4 sm:p-5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-amber-200 mb-1">
              Difficulty, Volatility &amp; Static Baseline Disclosure
            </h3>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              {formulaBreakdown.riskNote}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Tailored 4-Question FAQ */}
      <section aria-labelledby="page-faq-heading" className="border-t border-white/10 pt-10">
        <div className="text-xs font-mono text-[#00d4ff] mb-2">
          Frequently Asked Questions · {subjectName}
        </div>
        <h2
          id="page-faq-heading"
          className="font-orbitron font-bold text-xl sm:text-2xl text-white mb-6"
        >
          {subjectName} — Common Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <article
                key={faq.question}
                className="rounded-xl bg-white/[0.03] border border-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <h3 className="font-semibold text-sm sm:text-base text-white pr-2">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-4 h-4 text-[#00ff88] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/10">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Related Calculators & Competing Hardware (6 Internal Links) */}
      <section aria-labelledby="related-tools-heading" className="border-t border-white/10 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono text-gray-400 mb-1">
              Related Calculators &amp; Competing Hardware
            </div>
            <h2
              id="related-tools-heading"
              className="font-orbitron font-bold text-xl sm:text-2xl text-white"
            >
              Explore Related Benchmarks &amp; Tools
            </h2>
          </div>

          <button
            type="button"
            onClick={onLaunchSimulator}
            className="px-4 py-2 rounded-lg bg-[#00ff88] text-black font-semibold text-xs hover:bg-[#00e67a] transition-colors cursor-pointer whitespace-nowrap"
          >
            Open Zero-Load Mining Lab
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {relatedLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath(link.href);
              }}
              className="group rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#00ff88]/40 p-4 flex flex-col justify-between gap-3 transition-all"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-gray-400 font-mono mb-1.5">
                  {link.category === 'Calculator' ? (
                    <Calculator className="w-3.5 h-3.5 text-[#00ff88]" />
                  ) : (
                    <Cpu className="w-3.5 h-3.5 text-[#00d4ff]" />
                  )}
                  <span>{link.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{link.meta}</span>
                </div>
                <span className="font-semibold text-sm text-white group-hover:text-[#00ff88] transition-colors block">
                  {link.label}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#00d4ff] group-hover:translate-x-0.5 transition-transform">
                Open tool <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
