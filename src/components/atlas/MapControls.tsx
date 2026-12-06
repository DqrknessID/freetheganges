import React from 'react';
import { Plus, Minus, RotateCcw, Maximize2, Minimize2, Radio } from 'lucide-react';

interface MapControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetBounds: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onZoomIn,
  onZoomOut,
  onResetBounds,
  isFullscreen,
  onToggleFullscreen,
}) => {
  return (
    <>
      {/* Top Left Basemap Pill */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 pointer-events-auto">
        <div className="bg-surface/95 border-2 border-ink rounded-full px-3.5 py-1.5 text-xs font-semibold text-text-primary shadow-ink-sm flex items-center gap-2">
          <Radio className="w-3.5 h-3.5 text-brand-emerald" />
          <span>Esri Cartographic Atlas</span>
        </div>
      </div>

      {/* Top Right Floating Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 pointer-events-auto">
        <div className="flex flex-col bg-surface border-2 border-ink rounded-xl shadow-ink-sm overflow-hidden">
          <button
            type="button"
            onClick={onZoomIn}
            title="Zoom In"
            aria-label="Zoom In"
            className="min-h-[44px] min-w-[44px] p-2.5 text-text-primary hover:bg-surface-elevated transition-colors flex items-center justify-center border-b-2 border-ink"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onZoomOut}
            title="Zoom Out"
            aria-label="Zoom Out"
            className="min-h-[44px] min-w-[44px] p-2.5 text-text-primary hover:bg-surface-elevated transition-colors flex items-center justify-center"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={onResetBounds}
          title="Reset Map Bounds to GBM Basin"
          aria-label="Reset Map Bounds to GBM Basin"
          className="min-h-[44px] min-w-[44px] bg-surface hover:bg-brand-cobaltSoft border-2 border-ink rounded-xl p-2 text-text-primary shadow-ink-sm flex items-center justify-center transition-colors"
        >
          <RotateCcw className="w-4 h-4 text-brand-cobalt" />
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          title="Toggle Fullscreen"
          aria-label="Toggle Fullscreen"
          className="min-h-[44px] min-w-[44px] bg-surface hover:bg-brand-emeraldSoft border-2 border-ink rounded-xl p-2 text-text-primary shadow-ink-sm flex items-center justify-center transition-colors"
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4 text-text-primary" />
          ) : (
            <Maximize2 className="w-4 h-4 text-brand-emerald" />
          )}
        </button>
      </div>
    </>
  );
};
