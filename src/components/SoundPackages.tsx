import type { CSSProperties } from 'react';
import { ArrowDownRight, Check } from 'lucide-react';
import { deliveryTerms, soundPackages, startingPrice, voidPackages, type SoundPackage } from '../sound';

interface SoundPackagesProps {
  voidOnly?: boolean;
  onSelect: (tier: SoundPackage['tier']) => void;
}

export default function SoundPackages({ voidOnly, onSelect }: SoundPackagesProps) {
  const packages = voidOnly ? voidPackages : soundPackages;
  return (
    <div className={`grid gap-6 ${voidOnly ? 'md:grid-cols-2' : 'lg:grid-cols-3'}`}>
      {packages.map((pkg, index) => (
        <article
          key={pkg.tier}
          className={`lc-card lc-reveal flex flex-col p-6 sm:p-8 ${pkg.tier === 'Medium' ? 'lc-card--featured' : ''}`}
          style={{ '--i': index } as CSSProperties}
        >
          <p className="lc-label lc-label--aura">{pkg.tier} / {pkg.audience}</p>
          <h3 className="text-3xl font-bold tracking-tight mt-4">{pkg.name}</h3>
          <p className="text-xl text-teal-300 mt-1">{startingPrice(pkg)}</p>
          <p className="my-5 pb-5 border-b border-white/10 text-white/80">{pkg.system}</p>
          <ul className="space-y-3 text-sm text-white/75 mb-8">
            {[deliveryTerms(pkg), ...pkg.includes].map(item => (
              <li key={item} className="flex items-start gap-2">
                <Check size={16} className="text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => onSelect(pkg.tier)}
            className={`mt-auto flex items-center justify-center gap-2 px-4 py-3 ${pkg.tier === 'Medium' ? 'lc-btn' : 'lc-btn--ghost'}`}
          >
            {pkg.price ? 'Check my date' : 'Request a quote'}
            <span className="sr-only"> for {pkg.name}</span>
            <ArrowDownRight size={18} aria-hidden="true" />
          </a>
        </article>
      ))}
    </div>
  );
}
