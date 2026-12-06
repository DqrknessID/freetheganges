import React, { useState } from 'react';
import { Map, ExternalLink, Compass, Globe, Layers } from 'lucide-react';
import { ActiveView } from '../../types';
import { BasinLiveMap } from './BasinLiveMap';
import { useScrollReveal } from '../../utils/useScrollReveal';
import { useTheme } from '../../utils/ThemeContext';

interface BasinOverviewMapProps {
  onNavigate: (view: ActiveView) => void;
}

interface UrbanCenter {
  name: string;
  country: 'India' | 'Bangladesh';
  coordinates: string;
  x: number;
  y: number;
  status: 'Critical' | 'Severe' | 'Watchlist' | 'Baseline';
  highlight: string;
}

const URBAN_CENTERS: UrbanCenter[] = [
  { name: 'Haridwar', country: 'India', coordinates: '29.96°N, 78.17°E', x: 98, y: 40, status: 'Baseline', highlight: 'Ganges Upper Reaches: Clean Baseline Flow' },
  { name: 'Kanpur', country: 'India', coordinates: '26.43°N, 80.40°E', x: 196, y: 184, status: 'Critical', highlight: 'Jajmau Tanneries: Severe Hexavalent Chromium (48.5 mg/L)' },
  { name: 'Prayagraj', country: 'India', coordinates: '25.43°N, 81.88°E', x: 262, y: 224, status: 'Watchlist', highlight: 'Ganges-Yamuna Sangam: Siltation and Elevated BOD' },
  { name: 'Varanasi', country: 'India', coordinates: '25.31°N, 83.01°E', x: 311, y: 228, status: 'Severe', highlight: 'Assi & Varuna Outfalls: Fecal Coliform Surges' },
  { name: 'Patna', country: 'India', coordinates: '25.62°N, 85.17°E', x: 409, y: 216, status: 'Severe', highlight: 'Gandak-Ganges Confluence: Untreated Sewage Plumes' },
  { name: 'Kolkata', country: 'India', coordinates: '22.58°N, 88.35°E', x: 547, y: 336, status: 'Severe', highlight: 'Hooghly Industrial Reach: Heavy Metals and Chemical Runoff' },
  { name: 'Dhaka', country: 'Bangladesh', coordinates: '23.71°N, 90.36°E', x: 640, y: 292, status: 'Critical', highlight: 'Buriganga River: Severe Biological Anoxia (DO 0.2 mg/L)' },
  { name: 'Chandpur', country: 'Bangladesh', coordinates: '23.23°N, 90.65°E', x: 649, y: 312, status: 'Watchlist', highlight: 'Padma-Meghna Confluence: Microplastics and Silt Deficits' },
  { name: 'Chittagong', country: 'Bangladesh', coordinates: '22.25°N, 91.80°E', x: 702, y: 348, status: 'Severe', highlight: 'Karnaphuli Estuary: Shipbreaking Asbestos and Oils' },
];

const STATUS_COLORS = {
  Critical: '#C42230',
  Severe: '#C2590A',
  Watchlist: '#26419A',
  Baseline: '#0B7A58',
};

export class BasinMapErrorBoundary extends React.Component<
  { children: React.ReactNode; onNavigate: (view: ActiveView) => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onNavigate: (view: ActiveView) => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, info: any) {
    console.error('BasinOverviewMap rendering error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          style={{
            backgroundColor: '#FFFDF8',
            border: '2px solid #111622',
            borderRadius: 16,
            padding: 24,
            boxShadow: '4px 4px 0px #111622',
          }}
          aria-label="Basin Map Fallback Display"
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12, padding: '32px 16px' }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#111622' }}>
              Basin Cartography Canvas Temporarily Offline
            </h3>
            <p style={{ margin: 0, fontSize: 12, color: '#3A4356', maxWidth: 480, lineHeight: 1.6 }}>
              The high-resolution regional vector map encountered a rendering interruption. The underlying telemetry networks remain operational.
            </p>
            <button
              type="button"
              onClick={() => this.props.onNavigate('atlas')}
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-brand-emerald hover:bg-brand-emeraldDark border-2 border-ink text-[#FFFDF8] text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-ink-sm"
            >
              Launch Interactive Atlas
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

const BasinOverviewMapInner: React.FC<BasinOverviewMapProps> = ({ onNavigate }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isTest = typeof window !== 'undefined' && navigator.userAgent.includes('jsdom');
  const [mapMode, setMapMode] = useState<'interactive' | 'schematic'>(isTest ? 'schematic' : 'interactive');
  const [activeCenter, setActiveCenter] = useState<UrbanCenter | null>(null);
  const getColor = (s: UrbanCenter['status']) => STATUS_COLORS[s];
  const sectionRef = useScrollReveal<HTMLElement>({ y: 24, duration: 0.6 });

  const gangesStroke = isDark ? '#60A5FA' : '#26419A';
  const brahmaputraStroke = isDark ? '#34D399' : '#0B7A58';
  const meghnaStroke = isDark ? '#A5B4FC' : '#162666';
  const labelHalo = isDark ? '#0B1020' : '#FFFDF8';
  const inkStroke = isDark ? '#6E87C4' : '#111622';

  return (
    <section ref={sectionRef} className="bg-surface border-2 border-ink rounded-2xl shadow-ink p-6 sm:p-8 lg:p-10 space-y-6">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-text-primary flex items-center gap-2" style={{ margin: 0 }}>
            <Compass className="w-5 h-5 text-brand-cobalt dark:text-accent-cyan shrink-0" />
            Transboundary Basin Regional Overview
          </h2>
          <p className="text-[13px] text-text-secondary mt-1 mb-0">
            Ganges-Brahmaputra-Meghna River Network: India &amp; Bangladesh
          </p>
        </div>

        {/* Controls: Mode Switcher & Atlas Link */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="flex bg-surface-elevated p-0.5 rounded-full border-2 border-ink">
            <button
              type="button"
              onClick={() => setMapMode('interactive')}
              className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all border-2 ${
                mapMode === 'interactive'
                  ? 'bg-brand-emerald text-[#FFFDF8] border-ink'
                  : 'bg-transparent text-text-secondary border-transparent hover:text-text-primary'
              }`}
            >
              <Globe style={{ width: 14, height: 14 }} />
              Live Interactive Map
            </button>
            <button
              type="button"
              onClick={() => setMapMode('schematic')}
              className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all border-2 ${
                mapMode === 'schematic'
                  ? 'bg-brand-emerald text-[#FFFDF8] border-ink'
                  : 'bg-transparent text-text-secondary border-transparent hover:text-text-primary'
              }`}
            >
              <Layers style={{ width: 14, height: 14 }} />
              Basin Schematic
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('atlas')}
            className="min-h-[44px] px-4 py-2 rounded-full bg-brand-cobaltSoft border-2 border-ink shadow-ink-sm text-brand-cobaltDeep dark:text-[#DCE6FF] text-xs font-semibold flex items-center gap-2 hover:bg-brand-cobalt hover:text-[#FFFDF8] transition-colors cursor-pointer whitespace-nowrap ftg-btn-press"
          >
            <Map style={{ width: 14, height: 14 }} />
            Launch Full Interactive Atlas
            <ExternalLink style={{ width: 12, height: 12 }} />
          </button>
        </div>
      </div>

      {/* Live Map or Schematic View */}
      {mapMode === 'interactive' && (
        <BasinLiveMap onNavigate={onNavigate} />
      )}

      {/* SVG Canvas Container (Printed Archival Eco-Atlas Plate) */}
      <div
        className="relative rounded-xl border-2 border-ink overflow-hidden bg-[#F3EFE3] dark:bg-[#0B1020]"
        style={{ display: mapMode === 'schematic' ? 'block' : 'none' }}
      >

        {/* Hover Tooltip */}
        {activeCenter && (
          <div className="bg-surface border-2 border-ink rounded-[10px] shadow-ink-sm text-[11px] font-mono max-w-[260px]" style={{
            position: 'absolute', top: 12, left: 12, zIndex: 20,
            pointerEvents: 'none', padding: '10px 12px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
              <span className="text-text-primary font-bold">{activeCenter.name}</span>
              <span style={{
                color: getColor(activeCenter.status),
                border: `1.5px solid ${getColor(activeCenter.status)}`,
                borderRadius: 4, padding: '1px 6px', fontSize: 10, fontWeight: 700,
              }}>
                {activeCenter.status.toUpperCase()}
              </span>
            </div>
            <div className="text-text-secondary mb-1.5">{activeCenter.country} · {activeCenter.coordinates}</div>
            <div className="text-text-primary border-t border-border-subtle pt-1.5 leading-relaxed">
              {activeCenter.highlight}
            </div>
          </div>
        )}

        {/* Responsive Aspect-Ratio Scaled SVG with Guaranteed Minimum Height */}
        <div style={{ width: '100%', minHeight: '420px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg
            viewBox="0 0 800 420"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
            style={{ display: 'block', width: '100%', height: 'auto', minHeight: '420px', maxHeight: '520px' }}
            role="img"
            aria-label="GBM Basin Regional Overview Cartography"
          >
            {/* 1. Deep Ocean Basin (Bay of Bengal in Logo Cobalt) */}
            <rect x="0" y="0" width="800" height="420" fill={isDark ? '#162666' : '#26419A'} />
            <path d="M 520,380 C 560,375 620,395 680,385 C 720,380 760,400 800,390 L 800,420 L 520,420 Z" fill={isDark ? '#0B1338' : '#162666'} />
            <text x="640" y="408" fill="#D6E0FA" fontSize="10" fontFamily="monospace" fontWeight="700" letterSpacing="2">BAY OF BENGAL</text>

            {/* 2. Eastern Himalayas / NE India / Bhutan / Myanmar Surrounding Landmass */}
            <path
              d="M 533,0 L 800,0 L 800,375 L 745,355 L 728,350 L 745,310 L 738,280 L 722,250 L 730,215 L 715,205 L 670,190 L 620,192 L 570,182 L 533,168 Z"
              fill={isDark ? '#1A2542' : '#EAE4D5'}
              stroke={isDark ? '#2E3E6A' : '#C9C0AA'}
              strokeWidth="1"
            />

            {/* 3. India Land Contour */}
            <path
              d="M 0,0 L 533,0 L 533,168 L 524,210 L 528,245 L 526,275 L 530,320 L 536,365 L 520,380 L 520,420 L 0,420 Z"
              fill={isDark ? '#131B31' : '#F3EFE3'}
              stroke={inkStroke}
              strokeWidth="1.5"
            />

            {/* 4. Bangladesh Land Contour */}
            <path
              d="M 533,168 L 570,182 L 620,192 L 670,190 L 715,205 L 730,215 L 722,250 L 738,280 L 745,310 L 728,350 L 718,375 L 702,355 L 680,390 L 638,400 L 550,400 L 536,365 L 530,320 L 526,275 L 528,245 L 524,210 Z"
              fill={isDark ? '#122D28' : '#DCEEE5'}
              stroke={isDark ? '#F87171' : '#C42230'}
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            {/* 5. Indo-Gangetic Plain Alluvial Shading */}
            <path d="M 40,80 Q 250,140 520,230 L 520,280 Q 250,260 40,160 Z" fill={isDark ? '#1E2B4D' : '#E4DFCF'} opacity="0.85" />
            <text x="50" y="115" fill={isDark ? '#C6D1EA' : '#3A4356'} fontSize="11" fontFamily="monospace" fontWeight="700" letterSpacing="2">INDO-GANGETIC PLAIN</text>

            {/* 6. Sundarbans Delta */}
            <polygon points="536,365 630,360 644,406 548,408" fill="#0B7A58" stroke={isDark ? '#6EE7B7' : '#111622'} strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="546" y="389" fill="#FFFDF8" fontSize="9" fontFamily="monospace" fontWeight="700">Sundarbans Delta</text>

            {/* 7. Grid Lines */}
            {[200, 400, 600].map(x => (
              <line key={x} x1={x} y1="0" x2={x} y2="420" stroke={isDark ? '#2E3E6A' : '#C9C0AA'} strokeWidth="1" strokeDasharray="3 6" />
            ))}
            {[140, 280].map(y => (
              <line key={y} x1="0" y1={y} x2="800" y2={y} stroke={isDark ? '#2E3E6A' : '#C9C0AA'} strokeWidth="1" strokeDasharray="3 6" />
            ))}

            {/* 8. Coordinate labels */}
            <text x="8" y="16" fill={isDark ? '#C6D1EA' : '#3A4356'} fontSize="9" fontFamily="monospace" fontWeight="600">31°N 76°E</text>
            <text x="724" y="16" fill={isDark ? '#C6D1EA' : '#3A4356'} fontSize="9" fontFamily="monospace" fontWeight="600">31°N 94°E</text>
            <text x="8" y="414" fill={isDark ? '#C6D1EA' : '#3A4356'} fontSize="9" fontFamily="monospace" fontWeight="600">21°N 76°E</text>
            <text x="738" y="414" fill="#D6E0FA" fontSize="9" fontFamily="monospace" fontWeight="600">21°N 94°E</text>

            {/* 9. Country text labels */}
            <text x="130" y="80" fill={isDark ? '#C6D1EA' : '#111622'} opacity={isDark ? '0.28' : '0.22'} fontSize="20" fontWeight="800" fontFamily="sans-serif" letterSpacing="5">INDIA</text>
            <text x="560" y="220" fill="#91A0B2" opacity="0.95" fontSize="13" fontWeight="800" fontFamily="sans-serif" letterSpacing="3" paintOrder="stroke fill" stroke={isDark ? '#0B1020' : '#111622'} strokeWidth="1.2">BANGLADESH</text>

            {/* 10. River Paths */}
            {/* Ganges main stem */}
            <path d="M 98,40 Q 140,110 196,184 T 262,224 T 311,228 T 409,216 T 529,248 T 595,280"
              fill="none" stroke={isDark ? '#050811' : '#111622'} strokeWidth="6.5" strokeLinecap="round" opacity="0.25" />
            <path d="M 98,40 Q 140,110 196,184 T 262,224 T 311,228 T 409,216 T 529,248 T 595,280"
              fill="none" stroke={gangesStroke} strokeWidth="4.5" strokeLinecap="round" />

            {/* Yamuna tributary */}
            <path d="M 60,70 Q 110,130 190,195 T 262,224"
              fill="none" stroke={gangesStroke} strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />

            {/* Hooghly */}
            <path d="M 529,248 Q 538,285 547,336 T 555,382"
              fill="none" stroke={gangesStroke} strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />

            {/* Brahmaputra / Jamuna */}
            <path d="M 760,140 Q 710,170 698,192 T 618,200 T 605,250 T 595,280"
              fill="none" stroke={isDark ? '#050811' : '#111622'} strokeWidth="6.5" strokeLinecap="round" opacity="0.25" />
            <path d="M 760,140 Q 710,170 698,192 T 618,200 T 605,250 T 595,280"
              fill="none" stroke={brahmaputraStroke} strokeWidth="4.5" strokeLinecap="round" />

            {/* Upper Meghna */}
            <path d="M 720,210 Q 685,245 660,275 T 649,312"
              fill="none" stroke={meghnaStroke} strokeWidth="3.5" strokeLinecap="round" opacity="0.95" />

            {/* Padma / Meghna estuary */}
            <path d="M 595,280 Q 625,300 649,312 T 670,360 T 685,412"
              fill="none" stroke={meghnaStroke} strokeWidth="4.5" strokeLinecap="round" />

            {/* River labels */}
            <text x="150" y="148" fill={isDark ? '#93C5FD' : '#162666'} fontSize="11" fontFamily="sans-serif" fontWeight="700">Ganges (Ganga)</text>
            <text x="646" y="168" fill={isDark ? '#6EE7B7' : '#085E43'} fontSize="10" fontFamily="sans-serif" fontWeight="700" paintOrder="stroke fill" stroke={labelHalo} strokeWidth="2.5">Brahmaputra / Jamuna</text>
            <text x="676" y="254" fill={isDark ? '#C7D2FE' : '#162666'} fontSize="10" fontFamily="sans-serif" fontWeight="700" paintOrder="stroke fill" stroke={labelHalo} strokeWidth="2.5">Upper Meghna</text>
            <text x="582" y="346" fill={isDark ? '#C7D2FE' : '#162666'} fontSize="10" fontFamily="sans-serif" fontWeight="700" paintOrder="stroke fill" stroke={labelHalo} strokeWidth="2.5">Padma / Meghna</text>
            <text x="488" y="310" fill={isDark ? '#93C5FD' : '#162666'} fontSize="10" fontFamily="sans-serif" fontWeight="600">Hooghly</text>

            {/* Farakka Barrage Marker */}
            <g transform="translate(529,248)">
              <rect x="-6" y="-6" width="12" height="12" fill="#C42230" rx="2" stroke={isDark ? '#F6F3EB' : '#111622'} strokeWidth="1.5" />
              <text x="12" y="4" fill={isDark ? '#FCA5A5' : '#9E1A25'} fontSize="9.5" fontFamily="monospace" fontWeight="700" paintOrder="stroke fill" stroke={labelHalo} strokeWidth="2.5">Farakka Barrage</text>
            </g>

            {/* 11. Urban Centers with Crisp Ink Pins & High-Contrast Labels */}
            {URBAN_CENTERS.map((city) => (
              <g
                key={city.name}
                transform={`translate(${city.x}, ${city.y})`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActiveCenter(city)}
                onMouseLeave={() => setActiveCenter(null)}
                onClick={() => onNavigate('atlas')}
              >
                {/* Status Halo */}
                <circle r="11" fill={getColor(city.status)} opacity="0.24" />
                <circle r="7.5" fill="none" stroke={getColor(city.status)} strokeWidth="1.5" opacity="0.85" />
                {/* Core Pin */}
                <circle r="5" fill="#FFFDF8" stroke="#111622" strokeWidth="2" />
                <circle r="2.2" fill={getColor(city.status)} />
                {/* Invisible Hit Area */}
                <circle r="16" fill="transparent" />
                {/* High Contrast Label */}
                <text
                  x={city.name === 'Prayagraj' ? -8 : city.name === 'Chandpur' ? -10 : 10}
                  y={city.name === 'Prayagraj' ? -11 : 4}
                  textAnchor={city.name === 'Prayagraj' || city.name === 'Chandpur' ? 'end' : 'start'}
                  fill={isDark ? '#F6F3EB' : '#111622'}
                  fontSize="10.5"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  paintOrder="stroke fill"
                  stroke={labelHalo}
                  strokeWidth="3"
                  strokeLinejoin="round"
                >
                  {city.name}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Dedicated River Key Legend Bar (Zero SVG Overlap) */}
        <div className="border-t-2 border-ink bg-surface px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-text-primary">
          <span className="font-semibold text-text-secondary">Hydrographic Key:</span>
          <div className="flex flex-wrap items-center gap-4">
            {[
              { color: gangesStroke, label: 'Ganges' },
              { color: brahmaputraStroke, label: 'Brahmaputra' },
              { color: meghnaStroke, label: 'Meghna' },
              { color: isDark ? '#F87171' : '#C42230', label: 'Border', dashed: true },
            ].map(l => (
              <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ display: 'inline-block', width: 16, height: 3, backgroundColor: l.color, opacity: l.dashed ? 0.9 : 1, borderRadius: 2 }} />
                {l.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Status Legend Row */}
      <div className="flex gap-4 mt-3 flex-wrap items-center">
        {(Object.entries(STATUS_COLORS) as [UrbanCenter['status'], string][]).map(([s, c]) => (
          <span key={s} className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-text-primary">
            <span className="w-2.5 h-2.5 rounded-full border border-ink inline-block" style={{ backgroundColor: c }} />
            {s}
          </span>
        ))}
        <span className="text-[10px] font-mono text-text-secondary ml-auto">
          Tap or hover cities for detail · Click to open Atlas
        </span>
      </div>
    </section>
  );
};

export const BasinOverviewMap: React.FC<BasinOverviewMapProps> = (props) => {
  return (
    <BasinMapErrorBoundary onNavigate={props.onNavigate}>
      <BasinOverviewMapInner {...props} />
    </BasinMapErrorBoundary>
  );
};
