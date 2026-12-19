import React from 'react';
import { HelpCircle } from 'lucide-react';
import { HOMEPAGE_SEO, MINING_LAB_FAQS } from '../data/miningLabSeo';

export const MiningLabFaq: React.FC = () => {
  return (
    <section
      id="mining-lab-faq"
      className="faq-section max-w-4xl mx-auto px-4 sm:px-6 my-12"
      aria-labelledby="mining-lab-faq-heading"
    >
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#00ff88] mb-2">
          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
          2026 Lab Reference
        </span>
        <h2
          id="mining-lab-faq-heading"
          className="font-orbitron font-extrabold text-xl sm:text-2xl text-white"
        >
          {HOMEPAGE_SEO.faqHeading}
        </h2>
      </div>

      <div className="space-y-4">
        {MINING_LAB_FAQS.map((item) => (
          <article key={item.question} className="faq-item">
            <h3 className="font-orbitron font-bold text-sm sm:text-base text-white mb-2">
              {item.question}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
