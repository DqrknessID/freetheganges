import React from 'react';
import { Activity, ChevronRight, ArrowUpRight } from 'lucide-react';
import { ActiveView } from '../../types';
import { useScrollReveal } from '../../utils/useScrollReveal';

interface MetricPanelsGridProps {
  onNavigate: (view: ActiveView) => void;
}

export interface OverviewMetricItem {
  id: string;
  category: string;
  metric: string;
  value: string;
  unit: string;
  status: 'Critical' | 'Severe' | 'Watchlist' | 'Monitored';
  exceedance: string;
  location: string;
  source: string;
  date: string;
  confidence: number;
  targetView: 'atlas' | 'indicators';
}

const OVERVIEW_METRICS: OverviewMetricItem[] = [
  {
    id: 'm1',
    category: 'Water Quality',
    metric: 'Dissolved Oxygen Deficit',
    value: '0.2',
    unit: 'mg/L',
    status: 'Critical',
    exceedance: 'Severe Anoxia (Standard: > 5.0 mg/L)',
    location: 'Dhaka, Buriganga River',
    source: 'DoE Bangladesh RTWQMS',
    date: 'November 2026',
    confidence: 96,
    targetView: 'indicators',
  },
  {
    id: 'm2',
    category: 'Heavy Metals',
    metric: 'Hexavalent Chromium (Cr-VI)',
    value: '48.5',
    unit: 'mg/L',
    status: 'Critical',
    exceedance: '970x WHO Drinking Limit (0.05 mg/L)',
    location: 'Kanpur, Jajmau Tannery Reach',
    source: 'CPCB Real-time Network',
    date: 'November 2026',
    confidence: 94,
    targetView: 'indicators',
  },
  {
    id: 'm3',
    category: 'Industrial Pollution',
    metric: 'Untreated Industrial Effluent',
    value: '450',
    unit: 'MLD',
    status: 'Critical',
    exceedance: '400+ Industrial Units Discharging',
    location: 'Middle Ganga Industrial Belt',
    source: 'NMCG Infrastructure Audit',
    date: 'October 2026',
    confidence: 90,
    targetView: 'atlas',
  },
  {
    id: 'm4',
    category: 'Agricultural Pollution',
    metric: 'Nitrate (NO3) Runoff',
    value: '14.2',
    unit: 'mg/L',
    status: 'Watchlist',
    exceedance: '1.42x Permissible Baseline (10.0 mg/L)',
    location: 'Kannauj to Prayagraj Belt',
    source: 'CPCB Basin Surveillance',
    date: 'November 2026',
    confidence: 92,
    targetView: 'indicators',
  },
  {
    id: 'm5',
    category: 'Air Quality (IGP Airshed)',
    metric: 'Atmospheric PM2.5 Inversion',
    value: '284',
    unit: 'µg/m³',
    status: 'Critical',
    exceedance: '18.9x WHO 24-hr Guideline (15 µg/m³)',
    location: 'Delhi-Varanasi-Patna Corridor',
    source: 'Copernicus Sentinel-5P',
    date: 'November 2026',
    confidence: 95,
    targetView: 'indicators',
  },
  {
    id: 'm6',
    category: 'Soil Contamination',
    metric: 'Alluvial Arsenic Translocation',
    value: '520',
    unit: 'µg/L',
    status: 'Critical',
    exceedance: '52.0x WHO Limit (10 µg/L)',
    location: 'Murshidabad & Nadia Aquifers',
    source: 'CGWB & SOES Bengal Study',
    date: 'September 2026',
    confidence: 97,
    targetView: 'indicators',
  },
  {
    id: 'm7',
    category: 'Biodiversity Vulnerability',
    metric: 'Ganges River Dolphin Density',
    value: '0.42',
    unit: 'ind / km',
    status: 'Severe',
    exceedance: '62% Population Decline since 2000',
    location: 'Vikramshila Sanctuary, Bihar',
    source: 'Wildlife Institute of India (WII)',
    date: 'Annual Assessment 2025-2026',
    confidence: 89,
    targetView: 'atlas',
  },
  {
    id: 'm8',
    category: 'Delta Conditions',
    metric: 'Estuarine Salinity Front',
    value: '8.4',
    unit: 'PSU',
    status: 'Watchlist',
    exceedance: '112 km Inland Penetration (Passur Reach)',
    location: 'Sundarbans Delta, Khulna Division',
    source: 'BWDB Coastal Hydrology',
    date: 'November 2026',
    confidence: 91,
    targetView: 'atlas',
  },
];

export const MetricPanelsGrid: React.FC<MetricPanelsGridProps> = ({ onNavigate }) => {
  const gridRef = useScrollReveal<HTMLDivElement>({ selector: '.metric-card', stagger: 0.06 });

  const getStatusBadgeClasses = (status: OverviewMetricItem['status']) => {
    switch (status) {
      case 'Critical':
      case 'Severe':
        return 'bg-brand-crimsonSoft text-brand-crimsonDark border border-brand-crimson/40';
      case 'Watchlist':
        return 'bg-[#FEF3C7] dark:bg-[#3A280A] text-[#9A4306] dark:text-[#FBBF24] border border-[#D97706]/40 dark:border-[#F59E0B]/50';
      case 'Monitored':
      default:
        return 'bg-brand-emeraldSoft text-brand-emeraldDark dark:text-[#6EE7B7] border border-brand-emerald/40';
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-text-primary flex items-center gap-2.5">
            <Activity className="w-5 h-5 text-brand-emerald" />
            Transboundary Environmental Metric Panels
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            Verified multi-parameter baseline measurements across India and Bangladesh
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('indicators')}
          className="min-h-[44px] px-4 py-2 rounded-full bg-surface border-2 border-ink shadow-ink-sm text-xs font-semibold text-text-primary hover:bg-brand-cobaltSoft flex items-center gap-1.5 self-start sm:self-auto ftg-btn-press"
        >
          <span>All Scientific Charts</span>
          <ChevronRight className="w-4 h-4 text-brand-cobalt" />
        </button>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {OVERVIEW_METRICS.map((item) => (
          <div
            key={item.id}
            className="metric-card bg-surface border-2 border-ink rounded-2xl p-6 space-y-4 shadow-ink-sm hover:-translate-y-0.5 hover:shadow-ink transition-all flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-text-secondary">
                  {item.category}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${getStatusBadgeClasses(item.status)}`}>
                  {item.status}
                </span>
              </div>

              <div className="font-bold text-text-primary text-sm line-clamp-1">
                {item.metric}
              </div>

              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-3xl font-extrabold font-mono text-text-primary tracking-tight">
                  {item.value}
                </span>
                <span className="text-xs font-mono text-text-secondary font-medium">
                  {item.unit}
                </span>
              </div>

              <p className="text-xs text-brand-crimsonDark font-semibold leading-relaxed">
                {item.exceedance}
              </p>
            </div>

            <div className="pt-4 border-t border-border-subtle space-y-2.5 text-xs text-text-secondary">
              <div className="truncate text-text-secondary">
                Location: <span className="text-text-primary font-medium">{item.location}</span>
              </div>
              <div className="flex justify-between items-center gap-2 text-[11px]">
                <span className="truncate">Source: {item.source}</span>
                <span className="text-text-primary shrink-0 font-mono font-semibold">Conf: {item.confidence}%</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(item.targetView)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-surface-elevated hover:bg-brand-emerald hover:text-[#FFFDF8] border-2 border-ink text-text-primary text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Examine in {item.targetView === 'atlas' ? 'Atlas' : 'Indicators'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
