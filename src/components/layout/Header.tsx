import React, { useState } from 'react';
import { 
  Compass, 
  Map as MapIcon, 
  Activity, 
  FileText, 
  Info, 
  Search, 
  Menu, 
  X, 
  ShieldCheck,
  Sun,
  Moon
} from 'lucide-react';
import { ActiveView, NavItem } from '../../types';
import { useTheme } from '../../utils/ThemeContext';

interface HeaderProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  onOpenMethodology: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', description: 'Regional Intelligence Dashboard' },
  { id: 'atlas', label: 'Environmental Atlas', description: 'Interactive GBM Basin GIS' },
  { id: 'indicators', label: 'Environmental Indicators', description: 'Scientific Data & Time Series' },
  { id: 'research', label: 'Research & Reports', description: 'Publications & Source Registry' },
  { id: 'about', label: 'About', description: 'Watchdog Charter & Mission' },
];

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigate,
  onOpenMethodology,
  searchQuery,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleNavClick = (view: ActiveView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  const getNavIcon = (id: ActiveView) => {
    switch (id) {
      case 'overview':
        return <Compass className="w-4 h-4" />;
      case 'atlas':
        return <MapIcon className="w-4 h-4" />;
      case 'indicators':
        return <Activity className="w-4 h-4" />;
      case 'research':
        return <FileText className="w-4 h-4" />;
      case 'about':
        return <Info className="w-4 h-4" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-sm border-b-2 border-ink transition-all">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* Wordmark & Brand Identity */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('overview')}
              className="flex items-center gap-2.5 text-left group min-h-[44px] min-w-[44px] py-1"
              aria-label="Free the Ganges Home"
            >
              <img
                src="/logo.png"
                alt="Free the Ganges logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain shrink-0 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-extrabold tracking-tight text-text-primary whitespace-nowrap">
                    FREE THE GANGES
                  </span>
                  <span className="sr-only">GBM BASIN MONITOR</span>
                </div>
                <p className="text-[11px] text-text-secondary font-sans hidden 2xl:block whitespace-nowrap">
                  Transboundary Environmental Intelligence Platform
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Primary Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 shrink-0" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] px-2.5 xl:px-3 py-2 rounded-full text-xs tracking-normal whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-brand-emerald text-[#FFFDF8] border-2 border-ink shadow-ink-sm font-semibold'
                      : 'text-text-secondary font-medium hover:text-text-primary hover:bg-surface-elevated border-2 border-transparent'
                  }`}
                >
                  <span className={isActive ? 'text-[#FFFDF8]' : 'text-text-muted'}>
                    {getNavIcon(item.id)}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Search Bar, Theme Switch & Methodology Modal Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Global Search Input */}
            <div className="relative hidden md:block lg:hidden xl:block w-32 2xl:w-48">
              <label htmlFor="global-basin-search" className="sr-only">
                Search basin rivers, hotspots, contaminants
              </label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary">
                <Search className="w-3.5 h-3.5" />
              </div>
              <input
                id="global-basin-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search basin..."
                className={`w-full h-9 pl-8 pr-3 bg-base border-2 text-xs text-text-primary rounded-xl placeholder:text-text-muted font-mono transition-all ${
                  searchFocused 
                    ? 'border-ink bg-surface shadow-ink-sm' 
                    : 'border-border-subtle hover:border-ink'
                }`}
              />
            </div>

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="min-h-[44px] min-w-[44px] p-2 rounded-full border-2 border-ink bg-surface-elevated hover:bg-surface-hover text-text-primary shadow-ink-sm flex items-center justify-center shrink-0 transition-all ftg-btn-press"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-accent-amber" />
              ) : (
                <Moon className="w-4 h-4 text-brand-cobalt" />
              )}
            </button>

            {/* Methodology Modal Trigger */}
            <button
              type="button"
              onClick={onOpenMethodology}
              className="min-h-[44px] px-3 py-2 rounded-full border-2 border-ink bg-brand-cobaltSoft hover:bg-brand-cobalt text-brand-cobaltDeep dark:text-[#DCE6FF] hover:text-[#FFFDF8] shadow-ink-sm text-xs font-mono font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all ftg-btn-press"
              title="Inspect scientific methodology and sensor validation protocol"
              aria-label="Open scientific methodology and sensor validation protocol"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Methodology</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-xl border-2 border-ink bg-surface-elevated text-text-primary hover:bg-surface-hover shadow-ink-sm transition-colors"
              aria-label={mobileMenuOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t-2 border-ink bg-surface px-4 py-4 space-y-3 animate-in slide-in-from-top-2">
          {/* Mobile Search Input */}
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search basin, hotspot, or parameter..."
              className="w-full h-11 pl-9 pr-3 bg-base border-2 border-border-subtle text-xs text-text-primary rounded-xl font-mono placeholder:text-text-muted focus:border-ink focus:outline-none"
            />
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-left text-xs flex items-center gap-3 transition-colors ${
                    isActive
                      ? 'bg-brand-emerald text-[#FFFDF8] border-2 border-ink shadow-ink-sm font-semibold'
                      : 'text-text-secondary font-medium hover:text-text-primary hover:bg-surface-elevated border-2 border-transparent'
                  }`}
                >
                  <span className={isActive ? 'text-[#FFFDF8]' : 'text-text-secondary'}>
                    {getNavIcon(item.id)}
                  </span>
                  <div>
                    <div className="font-semibold">{item.label}</div>
                    <div className={`text-[10px] font-mono ${isActive ? 'text-[#E3F7EE]' : 'text-text-muted'}`}>
                      {item.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
