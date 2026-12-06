import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Map, Activity, ShieldCheck, Layers } from 'lucide-react';
import { ActiveView } from '../../types';
import { useScrollReveal } from '../../utils/useScrollReveal';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const headlineWords = ['The', 'Ganges', 'is', 'under', 'pressure'];

interface HeroHeadlineProps {
  onNavigate: (view: ActiveView) => void;
  onOpenMethodology: () => void;
}

export const HeroHeadline: React.FC<HeroHeadlineProps> = ({
  onNavigate,
  onOpenMethodology,
}) => {
  const headlineRef = useRef<HTMLSpanElement>(null);
  const heroRevealRef = useScrollReveal<HTMLDivElement>({ selector: '.hero-reveal', stagger: 0.1 });

  useEffect(() => {
    if (typeof window === 'undefined' || process.env.NODE_ENV === 'test') {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll('.headline-word');
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none',
              once: true,
            },
          }
        );
      }
    }, headlineRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="bg-surface border-2 border-ink rounded-2xl shadow-cobalt p-8 sm:p-12 lg:p-14 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-14">
        
        {/* Main Positioning & Mission */}
        <div ref={heroRevealRef} className="space-y-6 max-w-3xl">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.08]">
            <span className="sr-only">The Ganges is under pressure</span>
            <span aria-hidden="true" ref={headlineRef} className="inline-block">
              {headlineWords.map((word, idx) => (
                <React.Fragment key={idx}>
                  <span className="headline-word inline-block will-change-transform">
                    {word}
                  </span>
                  {idx < headlineWords.length - 1 && ' '}
                </React.Fragment>
              ))}
            </span>
          </h1>

          <p className="hero-reveal text-text-secondary text-sm sm:text-base lg:text-lg leading-relaxed sm:leading-loose font-sans max-w-2xl">
            Draining 1.72 million square kilometers across northern India and Bangladesh, the transboundary 
            Ganges-Brahmaputra-Meghna basin supports over 650 million people. Today, untreated municipal outfalls, 
            concentrated industrial chemical discharges, widespread geogenic arsenic mobilization, and upstream flow 
            interruptions threaten ecological resilience and regional public health. FREE THE GANGES provides 
            independent, continuous, and scientifically verified surveillance of this critical watershed.
          </p>

          {/* Quick Status Metadata */}
          <div className="hero-reveal flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-text-secondary">
            <span>
              Basins Monitored: Ganges, Brahmaputra, Meghna
            </span>
            <span className="text-border-subtle hidden sm:inline">•</span>
            <span>
              Transboundary: India &amp; Bangladesh
            </span>
            <span className="text-border-subtle hidden sm:inline">•</span>
            <span>
              Active Stations: 16 Telemetry Hubs
            </span>
            <span className="text-border-subtle hidden sm:inline">•</span>
            <span className="text-brand-emeraldDark dark:text-[#6EE7B7] font-semibold">
              Status: Independent Watchdog
            </span>
          </div>

          {/* Interactive CTAs with min 44px tap target */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('atlas')}
              className="min-h-[44px] px-6 py-2.5 rounded-full bg-brand-emerald text-[#FFFDF8] border-2 border-ink shadow-ink-sm font-semibold text-xs flex items-center gap-2 hover:bg-brand-emeraldDark transition-all ftg-btn-press"
            >
              <Map className="w-4 h-4 text-[#FFFDF8]" />
              <span>Launch Environmental Atlas</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('indicators')}
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-brand-cobaltSoft border-2 border-ink shadow-ink-sm text-brand-cobaltDeep dark:text-[#DCE6FF] font-semibold text-xs flex items-center gap-2 hover:bg-brand-cobalt hover:text-[#FFFDF8] transition-all ftg-btn-press"
            >
              <Activity className="w-4 h-4" />
              <span>Examine Indicators</span>
            </button>

            <button
              type="button"
              onClick={onOpenMethodology}
              className="min-h-[44px] px-4 py-2.5 rounded-full text-text-secondary hover:text-text-primary hover:bg-surface-elevated font-medium text-xs flex items-center gap-1.5 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-brand-cobalt dark:text-accent-cyan" />
              <span>Data Methodology</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Panel (Color-Blocked Cobalt Card matching FTG Emblem) */}
        <div className="shrink-0 bg-brand-cobalt text-[#FFFDF8] border-2 border-ink rounded-2xl shadow-emerald p-6 lg:p-7 lg:w-84 space-y-4">
          <div className="flex items-center gap-3 pb-2 border-b border-[#FFFDF8]/20">
            <img
              src="/logo.png"
              alt="Free the Ganges official seal"
              width={48}
              height={48}
              className="w-12 h-12 object-contain shrink-0"
            />
            <div>
              <h3 className="text-xs font-semibold text-[#FFFDF8] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#9EE8CC]" />
                Basin Monitored Dimensions
              </h3>
              <p className="text-[11px] font-mono text-[#D6E2FC]">
                GBM Transboundary Watchdog
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs divide-y divide-[#FFFDF8]/20">
            <div className="flex justify-between pt-1 gap-4">
              <span className="text-[#D6E2FC]">Total Catchment Area:</span>
              <span className="text-[#FFFDF8] font-mono font-semibold">1,720,000 km²</span>
            </div>
            <div className="flex justify-between pt-2.5 gap-4">
              <span className="text-[#D6E2FC]">Riparian Population:</span>
              <span className="text-[#FFFDF8] font-mono font-semibold">650M+ Citizens</span>
            </div>
            <div className="flex justify-between pt-2.5 gap-4">
              <span className="text-[#D6E2FC]">Tracked River Systems:</span>
              <span className="text-[#FFFDF8] font-mono font-semibold">15 Major Rivers</span>
            </div>
            <div className="flex justify-between pt-2.5 gap-4">
              <span className="text-[#D6E2FC]">Documented Hotspots:</span>
              <span className="text-[#FFFDF8] font-mono font-semibold">11 High Priority</span>
            </div>
            <div className="flex justify-between pt-2.5 gap-4">
              <span className="text-[#D6E2FC]">Water Quality Hubs:</span>
              <span className="text-[#FFFDF8] font-mono font-semibold">16 Telemetry Stations</span>
            </div>
            <div className="flex justify-between pt-2.5 gap-4">
              <span className="text-[#D6E2FC]">Spatial Bounds:</span>
              <span className="text-[#FFFDF8] font-mono font-semibold">20°N-32°N, 73°E-98°E</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
