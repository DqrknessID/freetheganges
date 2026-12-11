import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { 
  riverPaths, 
  hotspotsData, 
  industrialFacilities, 
  waterQualityStations, 
  ecologicalZones 
} from '../../data';
import { SeverityTier } from '../../types/geo';
import { SelectedEntity } from './LocationInspector';
import { useTheme } from '../../utils/ThemeContext';

interface AtlasMapCanvasProps {
  showRivers: boolean;
  showHotspots: boolean;
  showIndustries: boolean;
  showStations: boolean;
  showEcoZones: boolean;
  selectedSeverity: SeverityTier | 'All';
  searchQuery: string;
  onSelectEntity: (entity: SelectedEntity) => void;
  resetTrigger: number;
  zoomInTrigger: number;
  zoomOutTrigger: number;
}

export const AtlasMapCanvas: React.FC<AtlasMapCanvasProps> = ({
  showRivers,
  showHotspots,
  showIndustries,
  showStations,
  showEcoZones,
  selectedSeverity,
  searchQuery,
  onSelectEntity,
  resetTrigger,
  zoomInTrigger,
  zoomOutTrigger,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const baseTileLayerRef = useRef<L.TileLayer | null>(null);
  const refTileLayerRef = useRef<L.TileLayer | null>(null);
  const fallbackTriggeredRef = useRef<boolean>(false);
  const onSelectEntityRef = useRef(onSelectEntity);
  onSelectEntityRef.current = onSelectEntity;

  // Layer group refs
  const riversLayerRef = useRef<L.LayerGroup | null>(null);
  const hotspotsLayerRef = useRef<L.LayerGroup | null>(null);
  const industriesLayerRef = useRef<L.LayerGroup | null>(null);
  const stationsLayerRef = useRef<L.LayerGroup | null>(null);
  const ecoZonesLayerRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    try {
      const map = L.map(mapContainerRef.current, {
        center: [25.60, 84.80],
        zoom: 5,
        minZoom: 4,
        maxZoom: 18,
        maxBounds: [
          [19.5, 72.0],
          [32.5, 98.5],
        ],
        zoomControl: false,
        attributionControl: false,
      });

      try {
        map.fitBounds(
          [
            [21.5, 77.2],
            [30.5, 92.5],
          ],
          { padding: [36, 36] }
        );
      } catch {
        // ignore in headless/test runtime
      }

      // Primary: Esri World Light/Dark Gray Base (100% free public REST service, NO API key required, NO watermark)
      // Fallback: OpenStreetMap
      const tileTheme = isDark ? 'World_Dark_Gray' : 'World_Light_Gray';
      const primaryTileUrl = `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${tileTheme}_Base/MapServer/tile/{z}/{y}/{x}`;
      const fallbackTileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

      fallbackTriggeredRef.current = false;
      const tileLayer = L.tileLayer(primaryTileUrl, {
        maxZoom: 16,
        attribution: '&copy; <a href="https://www.esri.com">Esri</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      });

      tileLayer.on('tileerror', () => {
        if (!fallbackTriggeredRef.current) {
          fallbackTriggeredRef.current = true;
          try {
            tileLayer.setUrl(fallbackTileUrl);
          } catch {
            // Guard against headless/test environments where DOM or setUrl might be limited
          }
        }
      });

      tileLayer.addTo(map);
      baseTileLayerRef.current = tileLayer;

      // Esri Reference overlay for geographic labels and boundaries
      try {
        const refLayer = L.tileLayer(
          `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${tileTheme}_Reference/MapServer/tile/{z}/{y}/{x}`,
          { maxZoom: 16, opacity: 0.85 }
        ).addTo(map);
        refTileLayerRef.current = refLayer;
      } catch {
        // Guard against headless/test environments
      }

      // Create Layer Groups
      const riversGroup = L.layerGroup().addTo(map);
      const hotspotsGroup = L.layerGroup().addTo(map);
      const industriesGroup = L.layerGroup().addTo(map);
      const stationsGroup = L.layerGroup().addTo(map);
      const ecoZonesGroup = L.layerGroup().addTo(map);

      riversLayerRef.current = riversGroup;
      hotspotsLayerRef.current = hotspotsGroup;
      industriesLayerRef.current = industriesGroup;
      stationsLayerRef.current = stationsGroup;
      ecoZonesLayerRef.current = ecoZonesGroup;

      mapInstanceRef.current = map;
    } catch (err) {
      // In headless test environments (Vitest / JSDOM), Leaflet DOM initialization may fail safely
      console.warn('Leaflet map initialization skipped or limited in current runtime:', err);
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && mapContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        try {
          mapInstanceRef.current?.invalidateSize();
        } catch {
          // ignore in test
        }
      });
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      resizeObserver?.disconnect();
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch {
          // ignore cleanup errors in test
        }
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Rivers Layer
  useEffect(() => {
    const group = riversLayerRef.current;
    if (!group) return;

    group.clearLayers();

    if (!showRivers) return;

    riverPaths
      .filter((river) => river.id !== 'riv-brahmaputra')
      .forEach((river) => {
      // Filter by search query if applicable
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        const matches = 
          river.name.toLowerCase().includes(q) ||
          river.system.toLowerCase().includes(q) ||
          river.description.toLowerCase().includes(q);
        if (!matches) return;
      }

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
        weight: river.width,
        opacity: 0.9,
        lineJoin: 'round',
        lineCap: 'round',
      });

      polyline.bindTooltip(`<strong>${river.name}</strong> (${river.system})`, {
        sticky: true,
        className: 'leaflet-custom-tooltip',
      });

      polyline.on('mouseover', () => {
        polyline.setStyle({ weight: river.width + 2, opacity: 1.0 });
      });

      polyline.on('mouseout', () => {
        polyline.setStyle({ weight: river.width, opacity: 0.85 });
      });

      polyline.on('click', () => {
        onSelectEntityRef.current({ type: 'river', data: river });
      });

      polyline.addTo(group);
    });
  }, [showRivers, searchQuery, isDark]);

  // Update Hotspots Layer
  useEffect(() => {
    const group = hotspotsLayerRef.current;
    if (!group) return;

    group.clearLayers();

    if (!showHotspots) return;

    hotspotsData.forEach((hotspot) => {
      // Filter by severity
      if (selectedSeverity !== 'All' && hotspot.severity !== selectedSeverity) {
        return;
      }

      // Filter by search query
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        const matches = 
          hotspot.name.toLowerCase().includes(q) ||
          hotspot.city.toLowerCase().includes(q) ||
          hotspot.state.toLowerCase().includes(q) ||
          hotspot.country.toLowerCase().includes(q) ||
          hotspot.primaryPollutants.some((p) => p.toLowerCase().includes(q));
        if (!matches) return;
      }

      const color = 
        hotspot.severity === 'Critical' 
          ? '#C42230' 
          : hotspot.severity === 'High' 
          ? '#C2590A' 
          : '#26419A';

      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div style="position:relative;width:28px;height:28px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
            <div class="animate-radar-pulse" style="position:absolute;width:28px;height:28px;border-radius:9999px;background-color:${color}33;border:1.5px solid ${color};"></div>
            <div style="width:13px;height:13px;border-radius:9999px;background-color:${color};border:2px solid #111622;box-shadow:1px 1px 0 #111622;"></div>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker(hotspot.coordinates, { icon: customIcon });

      marker.bindTooltip(`<strong>${hotspot.name}</strong><br/>${hotspot.severity} Severity`, {
        direction: 'top',
        className: 'bg-surface text-text-primary border border-border-strong font-mono text-xs px-2 py-1 rounded shadow-lg',
      });

      marker.on('click', () => {
        onSelectEntityRef.current({ type: 'hotspot', data: hotspot });
      });

      marker.addTo(group);
    });
  }, [showHotspots, selectedSeverity, searchQuery]);

  // Update Industrial Facilities Layer
  useEffect(() => {
    const group = industriesLayerRef.current;
    if (!group) return;

    group.clearLayers();

    if (!showIndustries) return;

    industrialFacilities.forEach((facility) => {
      // Filter by search query
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        const matches = 
          facility.name.toLowerCase().includes(q) ||
          facility.clusterName.toLowerCase().includes(q) ||
          facility.sector.toLowerCase().includes(q) ||
          facility.keyChemicals.some((c) => c.toLowerCase().includes(q));
        if (!matches) return;
      }

      const color = 
        facility.complianceStatus === 'Non-Compliant' 
          ? '#C42230' 
          : facility.complianceStatus === 'Partially Compliant' 
          ? '#0B7A58' 
          : '#C2590A';

      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div style="width:24px;height:24px;border-radius:6px;background:#FFFDF8;border:2px solid #111622;color:${color};display:flex;align-items:center;justify-content:center;box-shadow:2px 2px 0 #111622;cursor:pointer;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
            </svg>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L.marker(facility.coordinates, { icon: customIcon });

      marker.bindTooltip(`<strong>${facility.name}</strong><br/>${facility.sector} | ${facility.complianceStatus}`, {
        direction: 'top',
        className: 'bg-surface text-text-primary border border-border-strong font-mono text-xs px-2 py-1 rounded shadow-lg',
      });

      marker.on('click', () => {
        onSelectEntityRef.current({ type: 'industry', data: facility });
      });

      marker.addTo(group);
    });
  }, [showIndustries, searchQuery]);

  // Update Monitoring Stations Layer
  useEffect(() => {
    const group = stationsLayerRef.current;
    if (!group) return;

    group.clearLayers();

    if (!showStations) return;

    waterQualityStations.forEach((station) => {
      // Filter by search query
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        const matches = 
          station.stationName.toLowerCase().includes(q) ||
          station.river.toLowerCase().includes(q) ||
          station.location.toLowerCase().includes(q) ||
          station.primaryContaminant.toLowerCase().includes(q);
        if (!matches) return;
      }

      const isExceeded = station.exceedanceMultiplier > 1;
      const color = isExceeded ? '#C42230' : '#0B7A58';

      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div style="width:22px;height:22px;border-radius:9999px;background:#FFFDF8;border:2px solid ${color};color:${color};display:flex;align-items:center;justify-content:center;box-shadow:1.5px 1.5px 0 #111622;cursor:pointer;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
            </svg>
          </div>
        `,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      });

      const marker = L.marker(station.coordinates, { icon: customIcon });

      marker.bindTooltip(`<strong>${station.stationName}</strong><br/>${station.primaryContaminant}: ${station.measuredValue} ${station.unit}`, {
        direction: 'top',
        className: 'bg-surface text-text-primary border border-border-strong font-mono text-xs px-2 py-1 rounded shadow-lg',
      });

      marker.on('click', () => {
        onSelectEntityRef.current({ type: 'station', data: station });
      });

      marker.addTo(group);
    });
  }, [showStations, searchQuery]);

  // Update Ecological Zones Layer
  useEffect(() => {
    const group = ecoZonesLayerRef.current;
    if (!group) return;

    group.clearLayers();

    if (!showEcoZones) return;

    ecologicalZones.forEach((zone) => {
      // Filter by search query
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        const matches = 
          zone.name.toLowerCase().includes(q) ||
          zone.category.toLowerCase().includes(q) ||
          zone.keySpecies.some((s) => s.toLowerCase().includes(q));
        if (!matches) return;
      }

      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
          <div style="width:24px;height:24px;border-radius:9999px;background:#DDF3EA;border:2px solid #0B7A58;color:#0B7A58;display:flex;align-items:center;justify-content:center;box-shadow:1.5px 1.5px 0 #111622;cursor:pointer;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
            </svg>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L.marker(zone.coordinatesCentroid, { icon: customIcon });

      marker.bindTooltip(`<strong>${zone.name}</strong><br/>${zone.category} (${zone.protectionStatus})`, {
        direction: 'top',
        className: 'bg-surface text-text-primary border border-border-strong font-mono text-xs px-2 py-1 rounded shadow-lg',
      });

      marker.on('click', () => {
        onSelectEntityRef.current({ type: 'ecozone', data: zone });
      });

      marker.addTo(group);
    });
  }, [showEcoZones, searchQuery]);

  // Update Esri tile layers on Light/Dark mode change
  useEffect(() => {
    if (fallbackTriggeredRef.current) return;
    const tileTheme = isDark ? 'World_Dark_Gray' : 'World_Light_Gray';
    try {
      baseTileLayerRef.current?.setUrl(
        `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${tileTheme}_Base/MapServer/tile/{z}/{y}/{x}`
      );
      refTileLayerRef.current?.setUrl(
        `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${tileTheme}_Reference/MapServer/tile/{z}/{y}/{x}`
      );
    } catch {
      // ignore in headless/test runtime
    }
  }, [isDark]);

  // Handle Map Reset
  useEffect(() => {
    if (resetTrigger === 0 || !mapInstanceRef.current) return;
    try {
      mapInstanceRef.current.fitBounds(
        [
          [21.5, 77.2],
          [30.5, 92.5],
        ],
        { padding: [36, 36] }
      );
    } catch {
      // ignore in test
    }
  }, [resetTrigger]);

  // Handle Zoom In
  useEffect(() => {
    if (zoomInTrigger === 0 || !mapInstanceRef.current) return;
    try {
      mapInstanceRef.current.zoomIn();
    } catch {
      // ignore in test
    }
  }, [zoomInTrigger]);

  // Handle Zoom Out
  useEffect(() => {
    if (zoomOutTrigger === 0 || !mapInstanceRef.current) return;
    try {
      mapInstanceRef.current.zoomOut();
    } catch {
      // ignore in test
    }
  }, [zoomOutTrigger]);

  return (
    <div className="flex-1 w-full h-full relative overflow-hidden bg-[#E8EDF5] dark:bg-[#0B1020]" data-lenis-prevent>
      <div 
        ref={mapContainerRef} 
        data-testid="atlas-map-canvas"
        data-lenis-prevent
        className="w-full h-full min-h-[400px] z-10" 
      />
    </div>
  );
};
