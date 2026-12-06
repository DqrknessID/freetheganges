import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { riverPaths } from '../../data/riverPaths';
import { ActiveView } from '../../types';
import { useTheme } from '../../utils/ThemeContext';

interface BasinLiveMapProps {
  onNavigate: (view: ActiveView) => void;
}

const URBAN_CENTERS_GIS = [
  { name: 'Haridwar', country: 'India', lat: 29.96, lng: 78.17, status: 'Baseline', color: '#0B7A58', highlight: 'Ganges Upper Reaches: Clean Baseline Flow' },
  { name: 'Kanpur', country: 'India', lat: 26.43, lng: 80.40, status: 'Critical', color: '#C42230', highlight: 'Jajmau Tanneries: Severe Hexavalent Chromium (48.5 mg/L)' },
  { name: 'Prayagraj', country: 'India', lat: 25.43, lng: 81.88, status: 'Watchlist', color: '#26419A', highlight: 'Ganges-Yamuna Sangam: Siltation and Elevated BOD' },
  { name: 'Varanasi', country: 'India', lat: 25.31, lng: 83.01, status: 'Severe', color: '#C2590A', highlight: 'Assi & Varuna Outfalls: Fecal Coliform Surges' },
  { name: 'Patna', country: 'India', lat: 25.62, lng: 85.17, status: 'Severe', color: '#C2590A', highlight: 'Gandak-Ganges Confluence: Untreated Sewage Plumes' },
  { name: 'Kolkata', country: 'India', lat: 22.58, lng: 88.35, status: 'Severe', color: '#C2590A', highlight: 'Hooghly Industrial Reach: Heavy Metals and Chemical Runoff' },
  { name: 'Dhaka', country: 'Bangladesh', lat: 23.71, lng: 90.36, status: 'Critical', color: '#C42230', highlight: 'Buriganga River: Severe Biological Anoxia (DO 0.2 mg/L)' },
  { name: 'Chandpur', country: 'Bangladesh', lat: 23.23, lng: 90.65, status: 'Watchlist', color: '#26419A', highlight: 'Padma-Meghna Confluence: Microplastics and Silt Deficits' },
  { name: 'Chittagong', country: 'Bangladesh', lat: 22.25, lng: 91.80, status: 'Severe', color: '#C2590A', highlight: 'Karnaphuli Estuary: Shipbreaking Asbestos and Oils' },
];

export const BasinLiveMap: React.FC<BasinLiveMapProps> = ({ onNavigate }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseLayerRef = useRef<L.TileLayer | null>(null);
  const refLayerRef = useRef<L.TileLayer | null>(null);
  const riverLayersRef = useRef<{ layer: L.Polyline; system: string }[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;
    if (mapRef.current) return;

    try {
      const map = L.map(containerRef.current, {
        center: [25.6, 84.8],
        zoom: 5,
        minZoom: 4,
        maxZoom: 12,
        maxBounds: [
          [19.0, 72.0],
          [33.0, 98.0],
        ],
        zoomControl: true,
        attributionControl: false,
      });

      try {
        map.fitBounds(
          [
            [21.6, 77.5],
            [30.3, 92.2],
          ],
          { padding: [36, 36] }
        );
      } catch {
        // ignore in headless/test runtime
      }

      const tileTheme = isDark ? 'World_Dark_Gray' : 'World_Light_Gray';

      const baseLayer = L.tileLayer(
        `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${tileTheme}_Base/MapServer/tile/{z}/{y}/{x}`,
        { maxZoom: 16 }
      ).addTo(map);
      baseLayerRef.current = baseLayer;

      const refLayer = L.tileLayer(
        `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${tileTheme}_Reference/MapServer/tile/{z}/{y}/{x}`,
        { maxZoom: 16, opacity: 0.85 }
      ).addTo(map);
      refLayerRef.current = refLayer;

      // Render River Paths using Logo Cobalt / Emerald / Deep Indigo
      riverLayersRef.current = [];
      riverPaths
        .filter((river) => river.id !== 'riv-brahmaputra')
        .forEach((river) => {
        const riverColor = isDark
          ? river.system === 'Brahmaputra'
            ? '#34D399'
            : river.system === 'Meghna'
            ? '#A5B4FC'
            : '#60A5FA'
          : river.system === 'Brahmaputra'
          ? '#0B7A58'
          : river.system === 'Meghna'
          ? '#162666'
          : '#26419A';
        const polyline = L.polyline(river.coordinates, {
          color: riverColor,
          weight: Math.max(river.width || 3, 3.5),
          opacity: 0.92,
          lineJoin: 'round',
          lineCap: 'round',
        });

        polyline.bindTooltip(
          `<div style="font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:700;color:rgb(var(--color-text-primary));">${river.name} (${river.system})</div>`,
          { sticky: true, className: 'leaflet-archival-tooltip' }
        );

        polyline.addTo(map);
        riverLayersRef.current.push({ layer: polyline, system: river.system });
      });

      // Render Urban Centers Markers
      URBAN_CENTERS_GIS.forEach((city) => {
        const icon = L.divIcon({
          className: 'custom-city-pin',
          html: `
            <div style="position:relative;width:24px;height:24px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
              <div style="position:absolute;width:24px;height:24px;border-radius:50%;background:${city.color};opacity:0.25;"></div>
              <div style="width:14px;height:14px;border-radius:50%;background:#FFFDF8;border:2.5px solid #111622;display:flex;align-items:center;justify-content:center;box-shadow:1px 1px 0 #111622;">
                <div style="width:6px;height:6px;border-radius:50%;background:${city.color};"></div>
              </div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        const marker = L.marker([city.lat, city.lng], { icon });

        const popupContent = document.createElement('div');
        popupContent.style.fontFamily = 'Plus Jakarta Sans, sans-serif';
        popupContent.style.padding = '4px';
        popupContent.innerHTML = `
          <div style="font-weight:800;color:rgb(var(--color-text-primary));font-size:12px;margin-bottom:2px;">${city.name} (${city.country})</div>
          <div style="font-size:11px;color:${city.color};font-weight:700;margin-bottom:4px;">Status: ${city.status}</div>
          <div style="font-size:11px;color:rgb(var(--color-text-secondary));line-height:1.4;margin-bottom:8px;">${city.highlight}</div>
          <button id="inspect-${city.name}" style="background:#0B7A58;color:#FFFDF8;border:2px solid #111622;padding:6px 10px;border-radius:9999px;font-size:11px;cursor:pointer;width:100%;font-weight:700;box-shadow:2px 2px 0 #111622;">
            Inspect in Environmental Atlas
          </button>
        `;

        popupContent.querySelector(`#inspect-${city.name}`)?.addEventListener('click', () => {
          onNavigate('atlas');
        });

        marker.bindPopup(popupContent, {
          className: 'leaflet-archival-popup',
        });

        marker.bindTooltip(
          `<div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:700;color:rgb(var(--color-text-primary));">${city.name}</div>`,
          { direction: 'top', offset: [0, -12] }
        );

        marker.addTo(map);
      });

      mapRef.current = map;
    } catch (err) {
      console.warn('Leaflet live map initialization skipped in current runtime:', err);
    }

    return () => {
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch {
          // ignore cleanup in test
        }
        mapRef.current = null;
      }
    };
  }, [onNavigate]);

  // Sync Esri tile layers & river stroke contrast when Light/Dark mode toggles
  useEffect(() => {
    const tileTheme = isDark ? 'World_Dark_Gray' : 'World_Light_Gray';
    try {
      baseLayerRef.current?.setUrl(
        `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${tileTheme}_Base/MapServer/tile/{z}/{y}/{x}`
      );
      refLayerRef.current?.setUrl(
        `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${tileTheme}_Reference/MapServer/tile/{z}/{y}/{x}`
      );
      riverLayersRef.current.forEach(({ layer, system }) => {
        const riverColor = isDark
          ? system === 'Brahmaputra'
            ? '#34D399'
            : system === 'Meghna'
            ? '#A5B4FC'
            : '#60A5FA'
          : system === 'Brahmaputra'
          ? '#0B7A58'
          : system === 'Meghna'
          ? '#162666'
          : '#26419A';
        layer.setStyle({ color: riverColor });
      });
    } catch {
      // ignore in headless/test runtime
    }
  }, [isDark]);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border-2 border-ink bg-[#E8EDF5] dark:bg-[#0B1020]" data-lenis-prevent>
      <div
        ref={containerRef}
        data-lenis-prevent
        style={{ width: '100%', height: '460px', minHeight: '440px' }}
      />
    </div>
  );
};
