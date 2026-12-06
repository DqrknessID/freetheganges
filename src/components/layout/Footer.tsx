import React from 'react';
import { ShieldCheck, Globe } from 'lucide-react';
import { ActiveView } from '../../types';

interface FooterProps {
  onNavigate: (view: ActiveView) => void;
  onOpenMethodology: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenMethodology }) => {
  return (
    <footer className="w-full bg-brand-cobaltDeep border-t-2 border-ink text-[#E2E8F8] mt-auto text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Organization & Mission */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Free the Ganges Consortium logo"
                width={44}
                height={44}
                className="w-11 h-11 object-contain shrink-0"
              />
              <div>
                <span className="font-display text-base font-bold tracking-tight text-[#FFFDF8] block">
                  Free the Ganges Consortium
                </span>
                <span className="text-[10px] text-[#9EE8CC] font-mono font-medium">
                  Independent Monitor
                </span>
              </div>
            </div>
            <p className="text-[#CBD8F6] text-xs leading-relaxed">
              Independent environmental intelligence and scientific research platform monitoring transboundary 
              ecological degradation throughout the Ganges-Brahmaputra-Meghna (GBM) river basin across India and Bangladesh.
            </p>
            <div className="pt-1 flex items-center gap-2 text-[11px] text-[#CBD8F6] font-mono">
              <Globe className="w-3.5 h-3.5 text-[#9EE8CC]" />
              <span>Spatial Envelope: 20°N to 32°N, 73°E to 98°E</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#FFFDF8]">
              Navigation Corridors
            </h4>
            <ul className="space-y-1.5 text-[#CBD8F6]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('overview')}
                  className="min-h-[44px] flex items-center hover:text-[#FFFDF8] transition-colors"
                >
                  Regional Intelligence Dashboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('atlas')}
                  className="min-h-[44px] flex items-center hover:text-[#FFFDF8] transition-colors"
                >
                  Interactive Atlas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('indicators')}
                  className="min-h-[44px] flex items-center hover:text-[#FFFDF8] transition-colors"
                >
                  Environmental Indicators & Data
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="min-h-[44px] flex items-center hover:text-[#FFFDF8] transition-colors"
                >
                  Research Reports & Source Registry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="min-h-[44px] flex items-center hover:text-[#FFFDF8] transition-colors"
                >
                  Watchdog Charter & Mission
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Data Providers & Attribution */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#FFFDF8]">
              Verified Data Providers
            </h4>
            <ul className="space-y-1.5 text-[#CBD8F6] text-xs font-mono">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                <span>CPCB (Central Pollution Control Board, India)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                <span>BWDB (Bangladesh Water Development Board)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                <span>DoE (Department of Environment, Bangladesh)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                <span>Copernicus Sentinel-2 & Sentinel-5P</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                <span>NASA Earth Observing System (MODIS/Landsat)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                <span>WHO Guidelines for Drinking-water Quality</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Methodology & Scientific Governance */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#FFFDF8]">
              Scientific Governance
            </h4>
            <p className="text-[#CBD8F6] text-xs leading-relaxed">
              All environmental indicators are cross-verified against statutory WHO guidelines, CPCB surface water 
              classes, and Bangladesh ECR criteria. Sensor telemetry is audited for calibration drift.
            </p>
            <div>
              <button
                type="button"
                onClick={onOpenMethodology}
                className="min-h-[44px] px-4 py-2 rounded-full bg-surface text-text-primary border-2 border-ink shadow-ink-sm hover:bg-brand-emeraldSoft font-semibold text-xs flex items-center gap-2 transition-colors ftg-btn-press"
              >
                <ShieldCheck className="w-4 h-4 text-brand-emerald" />
                <span>Open Methodology Disclosure</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-[#FFFDF8]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#CBD8F6]">
          <div>
            &copy; 2026 Free the Ganges Research Consortium. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#E2E8F8] flex items-center gap-1.5 font-mono">
              <span className="w-2 h-2 rounded-full bg-[#34D399]" />
              Basin Telemetry Engine: Operational
            </span>
            <span className="font-mono text-[10px] text-[#CBD8F6]">Version 1.0.0-RC1</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
