import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import type { HCHOHotspot } from '@/types';
import { getRiskColor } from '@/utils';

interface HeatmapProps {
  hotspots: HCHOHotspot[];
  height?: string;
}

export function HCHOHeatmap({ hotspots, height = '400px' }: HeatmapProps) {
  return (
    <div style={{ height }} className="rounded-xl overflow-hidden border border-[rgba(0,200,255,0.12)]">
      <MapContainer
        center={[22.5, 80.0]}
        zoom={5}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; CARTO'
        />
        {hotspots.map(h => {
          const color = getRiskColor(h.riskLevel);
          const radius = 10 + h.intensity * 30;
          return (
            <CircleMarker
              key={h.id}
              center={[h.lat, h.lng]}
              radius={radius}
              pathOptions={{ color, fillColor: color, fillOpacity: 0.5, weight: 1.5 }}
            >
              <Popup>
                <div style={{ background: '#0d1f3c', color: '#e8f4ff', padding: '8px', borderRadius: '8px' }}>
                  <div style={{ fontWeight: 600 }}>{h.region}</div>
                  <div style={{ color, fontSize: 13 }}>{h.concentration} ppb HCHO</div>
                  <div style={{ color: '#7ba3c8', fontSize: 11 }}>
                    Area: {h.area} km² · Risk: {h.riskLevel}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
