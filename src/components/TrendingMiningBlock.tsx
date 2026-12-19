import React from 'react';
import { Flame, ArrowUpRight } from 'lucide-react';
import { TRENDING_MINING_LINKS, TrendingMiningLink } from '../data/miningLabSeo';

interface TrendingMiningBlockProps {
  onNavigatePath: (path: string) => void;
  onNavigateSectionQuery: (section: string) => void;
}

export const TrendingMiningBlock: React.FC<TrendingMiningBlockProps> = ({
  onNavigatePath,
  onNavigateSectionQuery,
}) => {
  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: TrendingMiningLink,
  ) => {
    e.preventDefault();
    if (link.routeType === 'home') {
      onNavigatePath('/');
    } else if (link.routeType === 'section') {
      onNavigateSectionQuery(link.target);
    } else {
      onNavigatePath(link.target);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-10">
      <aside className="trending-block" aria-label="Trending in Mining Lab">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-7 h-7 rounded-lg bg-[#00ff88]/15 border border-[#00ff88]/30 flex items-center justify-center text-[#00ff88] shrink-0">
            <Flame className="w-4 h-4" aria-hidden="true" />
          </span>
          <h2 className="font-orbitron font-bold text-xs sm:text-sm uppercase tracking-wider text-white">
            Trending in Mining Lab
          </h2>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TRENDING_MINING_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleClick(e, link)}
                className="trending-link group"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#00ff88] transition-colors leading-snug">
                    {link.label}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-gray-500 group-hover:text-[#00ff88] shrink-0 mt-0.5 transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <span className="block text-[11px] font-mono text-gray-400 mt-1.5">
                  {link.meta}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};
