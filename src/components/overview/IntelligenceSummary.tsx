import React from 'react';
import { Flame, FileText, ChevronRight, ArrowUpRight, AlertTriangle } from 'lucide-react';
import { ActiveView } from '../../types';
import { useScrollReveal } from '../../utils/useScrollReveal';

interface IntelligenceSummaryProps {
  onNavigate: (view: ActiveView) => void;
}

export const IntelligenceSummary: React.FC<IntelligenceSummaryProps> = ({ onNavigate }) => {
  const containerRef = useScrollReveal<HTMLElement>({ selector: '.intel-card', stagger: 0.1 });

  return (
    <section ref={containerRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Intelligence Briefing Card */}
      <div className="intel-card lg:col-span-2 bg-surface border-2 border-ink rounded-2xl shadow-ink p-8 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-display font-extrabold text-text-primary flex items-center gap-2">
            <Flame className="w-4 h-4 text-brand-crimson" />
            Regional Intelligence Dossier: Seasonal Hydrological Stagnation
          </h3>
          <span className="text-[11px] font-mono font-semibold text-text-secondary self-start sm:self-auto px-2.5 py-1 rounded-full bg-surface-elevated border border-border-subtle whitespace-nowrap shrink-0">
            Dossier Ref: GBM-INTEL-2026-11
          </span>
        </div>

        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          As monsoon discharge subsides, base river flow across the Middle Ganga and lower Yamuna has dropped below 
          historical seasonal medians. In Kanpur and Varanasi, dilution capacity is critically impaired, resulting in 
          elevated biochemical oxygen demand (BOD) exceeding 30 mg/L in immediate outfall mixing zones. Concurrently, 
          downstream in Dhaka, the Buriganga and Shitalakshya river systems are approaching near-total biological anoxia, 
          driven by untreated industrial textile effluents and municipal wastewater.
        </p>

        {/* Actionable Watchlist Points (Crimson Callout matching Logo Center Core) */}
        <div className="p-5 rounded-xl bg-brand-crimsonSoft border-2 border-ink space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-brand-crimson" />
            <h4 className="text-xs font-bold text-text-primary">
              Acute watchlist developments:
            </h4>
          </div>
          <ul className="space-y-1.5 text-xs text-text-secondary list-disc list-inside">
            <li>
              <span className="text-text-primary font-semibold">Kanpur Jajmau:</span> 36 MLD CETP operating above hydraulic capacity with direct bypass into Sisamau Nala.
            </li>
            <li>
              <span className="text-text-primary font-semibold">West Bengal Alluvial Belt:</span> Chronic shallow tube-well arsenic levels exceeding 300 µg/L across Murshidabad and Nadia.
            </li>
            <li>
              <span className="text-text-primary font-semibold">Farakka to Sundarbans:</span> Estuarine salinity intrusion extending 112 km upstream toward Khulna Division.
            </li>
            <li>
              <span className="text-text-primary font-semibold">Dhaka Buriganga:</span> Dissolved oxygen reaching critical low of 0.2 mg/L at Sadarghat terminal.
            </li>
          </ul>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('atlas')}
            className="min-h-[44px] px-5 py-2 rounded-full bg-brand-cobaltSoft hover:bg-brand-cobalt text-brand-cobaltDeep dark:text-[#DCE6FF] hover:text-[#FFFDF8] border-2 border-ink shadow-ink-sm text-xs font-semibold flex items-center gap-2 transition-colors ftg-btn-press"
          >
            <span>Inspect Affected Atlas Reaches</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('indicators')}
            className="min-h-[44px] px-4 py-2 rounded-full text-text-secondary hover:text-text-primary hover:bg-surface-elevated text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span>View Threshold Exceedance Charts</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Featured Research Publication Teaser (Color-Blocked Emerald Card) */}
      <div className="intel-card bg-brand-emeraldDark text-[#FFFDF8] border-2 border-ink rounded-2xl shadow-ink p-7 space-y-5 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#9EE8CC]" />
            <h3 className="text-base font-display font-extrabold text-[#FFFDF8]">
              Featured Research Assessment
            </h3>
          </div>

          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFFDF8]/15 border border-[#FFFDF8]/30 text-[11px] font-mono font-semibold text-[#FFFDF8]">
            Scientific Assessment 2026
          </span>

          <h4 className="text-sm font-bold text-[#FFFDF8] leading-snug">
            Transboundary Arsenic Hydrodynamics: Alluvial Transport Across the Bengal Delta Plain
          </h4>

          <p className="text-xs text-[#D6F0E4] leading-relaxed line-clamp-4">
            A comprehensive multi-year empirical investigation into the mobility of geogenic arsenic in shallow 
            Holocene aquifers between West Bengal and Southwestern Bangladesh, evaluating deep-well extraction 
            impacts and agricultural bioaccumulation.
          </p>

          <div className="text-[11px] text-[#B7E7D2] font-mono">
            Lead: Dr. A. K. Sengupta (Jadavpur University &amp; BUET Consortium)
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('research')}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-surface hover:bg-brand-emeraldSoft border-2 border-ink shadow-ink-sm text-xs font-bold text-text-primary flex items-center justify-center gap-2 transition-colors ftg-btn-press"
        >
          <span>View All Research &amp; Reports</span>
          <ChevronRight className="w-4 h-4 text-brand-emerald" />
        </button>
      </div>

    </section>
  );
};
