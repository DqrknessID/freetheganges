import React, { useState, useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Map, Layers, FileText, PanelRightOpen, PanelLeftOpen } from 'lucide-react';
import { SeverityTier } from '../../types';
import { hotspotsData } from '../../data';
import { LayerFilterPanel } from './LayerFilterPanel';
import { AtlasMapCanvas } from './AtlasMapCanvas';
import { LocationInspector, SelectedEntity } from './LocationInspector';
import { MapControls } from './MapControls';
import { MapLegend } from './MapLegend';

interface EnvironmentalAtlasProps {
  initialSearch?: string;
}

export const EnvironmentalAtlas: React.FC<EnvironmentalAtlasProps> = ({ initialSearch = '' }) => {
  // Layer toggles
  const [showRivers, setShowRivers] = useState(true);
  const [showHotspots, setShowHotspots] = useState(true);
  const [showIndustries, setShowIndustries] = useState(true);
  const [showStations, setShowStations] = useState(true);
  const [showEcoZones, setShowEcoZones] = useState(true);

  // Filters
  const [selectedSeverity, setSelectedSeverity] = useState<SeverityTier | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  // Active selected inspector entity (defaults to Kanpur Jajmau)
  const [selectedEntity, setSelectedEntity] = useState<SelectedEntity>({
    type: 'hotspot',
    data: hotspotsData[0],
  });
  const [isLayersOpen, setIsLayersOpen] = useState(true);
  const [isInspectorOpen, setIsInspectorOpen] = useState(true);

  const layersPanelRef = useRef<HTMLDivElement>(null);
  const inspectorPanelRef = useRef<HTMLDivElement>(null);

  // Mobile view tab: 'map' | 'layers' | 'inspector'
  const [mobileTab, setMobileTab] = useState<'map' | 'layers' | 'inspector'>('map');

  // Map state triggers
  const [resetTrigger, setResetTrigger] = useState(0);
  const [zoomInTrigger, setZoomInTrigger] = useState(0);
  const [zoomOutTrigger, setZoomOutTrigger] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleResetBounds = () => {
    setResetTrigger((prev) => prev + 1);
  };

  const handleZoomIn = () => {
    setZoomInTrigger((prev) => prev + 1);
  };

  const handleZoomOut = () => {
    setZoomOutTrigger((prev) => prev + 1);
  };

  const handleToggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
  };

  const handleSelectEntity = useCallback((entity: SelectedEntity) => {
    setSelectedEntity(entity);
    setIsInspectorOpen(true);
    setMobileTab('inspector');
  }, []);

  const handleCloseInspector = () => {
    setIsInspectorOpen(false);
    setMobileTab('map');
  };

  const handleOpenInspector = () => {
    setIsInspectorOpen(true);
    setMobileTab('inspector');
  };

  const handleCloseLayers = () => {
    setIsLayersOpen(false);
    setMobileTab('map');
  };

  const handleOpenLayers = () => {
    setIsLayersOpen(true);
    setMobileTab('layers');
  };

  useEffect(() => {
    const el = layersPanelRef.current;
    if (!isLayersOpen || !el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { x: -24, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.35,
          ease: 'power3.out',
          overwrite: true,
          clearProps: 'transform,opacity,visibility',
        }
      );
    });
    return () => mm.revert();
  }, [isLayersOpen]);

  useEffect(() => {
    const el = inspectorPanelRef.current;
    if (!isInspectorOpen || !el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { x: 24, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.35,
          ease: 'power3.out',
          overwrite: true,
          clearProps: 'transform,opacity,visibility',
        }
      );
    });
    return () => mm.revert();
  }, [isInspectorOpen]);

  return (
    <div 
      data-lenis-prevent
      className={`flex flex-col bg-base overflow-hidden ${
        isFullscreen ? 'fixed inset-0 z-50 h-screen w-screen' : 'h-[calc(100vh-4rem)]'
      }`}
    >
      {/* Top Atlas Sub-bar */}
      <div className="h-12 bg-surface border-b-2 border-ink px-4 flex items-center justify-between text-xs text-text-secondary shrink-0 z-20">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 font-bold text-text-primary">
            <img
              src="/logo.png"
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
              className="w-6 h-6 object-contain shrink-0"
            />
            <span className="font-display text-sm tracking-tight text-text-primary">GBM Basin GIS Atlas</span>
          </span>
          <span className="hidden md:inline text-border-subtle">|</span>
          <span className="hidden md:inline text-text-secondary">
            Coordinates: <span className="font-mono text-text-primary font-medium">20°N to 32°N, 73°E to 98°E</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-text-secondary">
            <span className="w-2 h-2 rounded-full bg-brand-emerald border border-ink" />
            <span className="hidden sm:inline text-text-secondary font-medium">15 Rivers / 11 Hotspots / 16 Stations Active</span>
          </span>
          <div className="text-text-secondary hidden lg:block font-mono text-[11px]">
            CRS: EPSG:4326 (WGS 84)
          </div>
        </div>
      </div>

      {/* Mobile Atlas Segmented Control Dock (visible on < lg) */}
      <div className="lg:hidden flex items-center justify-around bg-surface border-b-2 border-ink p-1.5 shrink-0 z-30 gap-1.5">
        <button
          type="button"
          onClick={() => setMobileTab('map')}
          className={`flex-1 py-2 px-2.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 min-h-[44px] transition-colors ${
            mobileTab === 'map'
              ? 'bg-brand-emerald text-[#FFFDF8] border-2 border-ink shadow-ink-sm'
              : 'text-text-secondary hover:text-text-primary bg-surface-elevated/60'
          }`}
          aria-label="View Map Canvas"
        >
          <Map className="w-3.5 h-3.5" />
          <span>Map Canvas</span>
        </button>
        <button
          type="button"
          onClick={handleOpenLayers}
          className={`flex-1 py-2 px-2.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 min-h-[44px] transition-colors ${
            isLayersOpen && mobileTab === 'layers'
              ? 'bg-brand-emerald text-[#FFFDF8] border-2 border-ink shadow-ink-sm'
              : 'text-text-secondary hover:text-text-primary bg-surface-elevated/60'
          }`}
          aria-label="View Layers and Filters"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Layers & Filters</span>
        </button>
        <button
          type="button"
          onClick={handleOpenInspector}
          className={`flex-1 py-2 px-2.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 min-h-[44px] transition-colors ${
            isInspectorOpen && mobileTab === 'inspector'
              ? 'bg-brand-emerald text-[#FFFDF8] border-2 border-ink shadow-ink-sm'
              : 'text-text-secondary hover:text-text-primary bg-surface-elevated/60'
          }`}
          aria-label="View Location Dossier"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Location Dossier</span>
        </button>
      </div>

      {/* Tri-Pane Main View Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Filter & Layer Rail */}
        {isLayersOpen && (
          <div
            ref={layersPanelRef}
            className={`${
              mobileTab === 'layers'
                ? 'max-lg:absolute max-lg:inset-0 max-lg:z-30 flex flex-col max-lg:w-full max-lg:h-full bg-surface lg:flex shrink-0'
                : 'hidden lg:flex shrink-0'
            }`}
          >
            <LayerFilterPanel
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              showRivers={showRivers}
              onToggleRivers={setShowRivers}
              showHotspots={showHotspots}
              onToggleHotspots={setShowHotspots}
              showIndustries={showIndustries}
              onToggleIndustries={setShowIndustries}
              showStations={showStations}
              onToggleStations={setShowStations}
              showEcoZones={showEcoZones}
              onToggleEcoZones={setShowEcoZones}
              selectedSeverity={selectedSeverity}
              onSelectSeverity={setSelectedSeverity}
              onClose={handleCloseLayers}
            />
          </div>
        )}

        {/* Center Map Canvas Area (Fluid Flex-1, always full width on mobile/tablet) */}
        <div role="region" aria-label="Environmental Atlas Map Canvas" className="flex-1 bg-base relative flex flex-col justify-between overflow-hidden w-full h-full">
          {/* Map Controls Floating Overlay */}
          <MapControls
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onResetBounds={handleResetBounds}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
          />

          {/* Floating Symbology Legend */}
          <div className="absolute bottom-4 left-4 z-20 pointer-events-auto">
            <MapLegend />
          </div>

          {/* Floating Reopen Layers Button when left panel is closed */}
          {!isLayersOpen && (
            <button
              type="button"
              onClick={handleOpenLayers}
              className="hidden lg:flex items-center gap-2 absolute top-14 left-4 z-20 px-3 py-2 rounded-xl bg-surface border-2 border-ink shadow-ink-sm text-xs font-semibold text-text-primary hover:bg-surface-hover transition-colors"
              aria-label="Open Layers & Filters"
            >
              <PanelLeftOpen className="w-4 h-4" />
              <span>Layers &amp; Filters</span>
            </button>
          )}

          {/* Floating Reopen Dossier Button when right panel is closed */}
          {!isInspectorOpen && (
            <button
              type="button"
              onClick={handleOpenInspector}
              className="hidden lg:flex items-center gap-2 absolute bottom-4 right-4 z-20 px-3 py-2 rounded-xl bg-surface border-2 border-ink shadow-ink-sm text-xs font-semibold text-text-primary hover:bg-surface-hover transition-colors"
              aria-label="Open Location Dossier"
            >
              <PanelRightOpen className="w-4 h-4" />
              <span>Location Dossier</span>
            </button>
          )}

          {/* Leaflet Map Canvas */}
          <AtlasMapCanvas
            showRivers={showRivers}
            showHotspots={showHotspots}
            showIndustries={showIndustries}
            showStations={showStations}
            showEcoZones={showEcoZones}
            selectedSeverity={selectedSeverity}
            searchQuery={searchQuery}
            onSelectEntity={handleSelectEntity}
            resetTrigger={resetTrigger}
            zoomInTrigger={zoomInTrigger}
            zoomOutTrigger={zoomOutTrigger}
          />
        </div>

        {/* Right Inspector Dossier Panel */}
        {isInspectorOpen && (
          <div
            ref={inspectorPanelRef}
            className={`${
              mobileTab === 'inspector'
                ? 'max-lg:absolute max-lg:inset-0 max-lg:z-30 flex flex-col max-lg:w-full max-lg:h-full bg-surface lg:flex shrink-0'
                : 'hidden lg:flex shrink-0'
            }`}
          >
            <LocationInspector
              selectedEntity={selectedEntity}
              onClose={handleCloseInspector}
            />
          </div>
        )}
      </div>
    </div>
  );
};
