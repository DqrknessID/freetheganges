import React from 'react';
import { FileCheck, Compass, Award, Globe2, FileCheck2, Scale } from 'lucide-react';
import { ActiveView } from '../../types';
import { useScrollReveal } from '../../utils/useScrollReveal';

interface WatchdogMissionProps {
  onNavigate: (view: ActiveView) => void;
  onOpenMethodology: () => void;
}

export const WatchdogMission: React.FC<WatchdogMissionProps> = ({
  onNavigate,
  onOpenMethodology,
}) => {
  const gridRef = useScrollReveal<HTMLDivElement>({ selector: '.principle-card', stagger: 0.1 });

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Institutional Charter Hero */}
      <section className="bg-surface border-2 border-ink rounded-2xl shadow-cobalt p-8 sm:p-12 lg:p-16 space-y-6 relative overflow-hidden">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Free the Ganges emblem"
            width={48}
            height={48}
            className="w-12 h-12 object-contain shrink-0"
          />
          <span className="text-xs font-semibold text-brand-emeraldDark dark:text-[#6EE7B7]">
            Independent environmental watchdog charter
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          FREE THE GANGES: Environmental Intelligence for the GBM Basin
        </h1>

        <p className="text-sm sm:text-base text-text-secondary leading-relaxed sm:leading-loose max-w-4xl">
          FREE THE GANGES is an independent environmental intelligence and scientific research initiative dedicated 
          to monitoring ecological degradation throughout the transboundary Ganges-Brahmaputra-Meghna (GBM) river basin. 
          Operating outside governmental agencies, corporate lobbies, and national political partisanship, the platform 
          serves as an open public-interest audit on the health of South Asia's most vital hydrological life-support system.
        </p>

        <div className="pt-2 flex flex-wrap gap-3.5">
          <button
            type="button"
            onClick={onOpenMethodology}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-brand-emerald text-[#FFFDF8] border-2 border-ink shadow-ink-sm font-semibold text-xs flex items-center gap-2 hover:bg-brand-emeraldDark transition-colors ftg-btn-press"
          >
            <FileCheck className="w-4 h-4 text-[#FFFDF8]" />
            <span>Open Sensor Methodology</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('atlas')}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-brand-cobaltSoft border-2 border-ink shadow-ink-sm hover:bg-brand-cobalt text-brand-cobaltDeep dark:text-[#DCE6FF] hover:text-[#FFFDF8] text-xs font-semibold flex items-center gap-2 transition-colors ftg-btn-press"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Basin GIS Atlas</span>
          </button>
        </div>
      </section>

      {/* Core Scientific & Institutional Principles */}
      <section className="space-y-6">
        <h2 className="font-display text-xl sm:text-2xl font-extrabold text-text-primary flex items-center gap-2.5">
          <Award className="w-5 h-5 text-brand-emerald" />
          Core scientific and institutional principles
        </h2>

        {/* Asymmetric Editorial Grid */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Primary Featured Anchor Card (Spans 2 columns on desktop) */}
          <div className="principle-card lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-surface border-2 border-ink shadow-emerald relative flex flex-col justify-between space-y-4 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-brand-cobaltSoft border-2 border-ink text-brand-cobaltDeep dark:text-[#DCE6FF] w-fit">
                  <Globe2 className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-emeraldSoft border border-brand-emerald/40 text-[11px] font-mono font-semibold text-brand-emeraldDark dark:text-[#6EE7B7]">
                  Primary Mandate
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-text-primary font-display">
                Transboundary Pan-Basin Holism
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Rivers do not respect sovereign political borders. By evaluating the Ganges, Brahmaputra, and Meghna as an 
                interconnected hydrological entity spanning India, Bangladesh, Nepal, and the Tibetan plateau, we resist 
                fragmented national narratives and expose regional ecological dependencies.
              </p>
            </div>
            <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-xs text-text-secondary">
              <span className="font-mono text-[11px] text-text-primary font-semibold">Pan-Basin Scope: 1,720,000 km² Catchment</span>
              <span className="font-mono text-[11px] text-text-secondary">Transboundary Riparian Integrity</span>
            </div>
          </div>

          {/* Secondary Pillars Stack (1 column) */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="principle-card p-6 rounded-2xl bg-surface border-2 border-ink shadow-ink-sm space-y-3 transition-colors flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="p-2 rounded-xl bg-brand-emeraldSoft border-2 border-ink text-brand-emeraldDark dark:text-[#6EE7B7] w-fit">
                  <FileCheck2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-text-primary font-display">
                  Transparent Provenance &amp; Zero Fabrication
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Every indicator displayed on FREE THE GANGES links to an authoritative physical monitoring station, 
                  satellite overpass, or peer-reviewed citation. We explicitly distinguish between measured observations, 
                  numerical models, and demonstrative prototypes. Missing telemetry is reported as N/D, never fabricated.
                </p>
              </div>
              <div className="pt-2 text-[11px] font-mono font-semibold text-brand-emeraldDark dark:text-[#6EE7B7]">
                Zero Fabrication Policy
              </div>
            </div>

            <div className="principle-card p-6 rounded-2xl bg-surface border-2 border-ink shadow-ink-sm space-y-3 transition-colors flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="p-2 rounded-xl bg-brand-crimsonSoft border-2 border-ink text-brand-crimsonDark w-fit">
                  <Scale className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-text-primary font-display">
                  Statutory Benchmarking Rigor
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Measurements are continuously assessed against WHO drinking guidelines, Indian Central Pollution Control 
                  Board (CPCB) Designated Best Use classes, and Bangladesh Environmental Conservation Rules (ECR), delivering 
                  an uncompromised audit of legal compliance.
                </p>
              </div>
              <div className="pt-2 text-[11px] font-mono font-semibold text-brand-crimsonDark">
                WHO / CPCB / ECR Standards
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
