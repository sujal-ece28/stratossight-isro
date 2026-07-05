import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import type { FireEvent } from '@/types';

interface FireMapProps {
  events: FireEvent[];
  height?: string;
}

export function FireMap({ events, height = '400px' }: FireMapProps) {
  return (
    <div style={{ height }} className="rounded-xl overflow-hidden border border-[rgba(255,107,53,0.2)]">
      <MapContainer
        center={[22.5, 82.0]}
        zoom={5}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; CARTO'
        />
        {events.map(e => {
          const intensity = Math.min(e.frp / 50, 1);
          const color = intensity > 0.7 ? '#ff4757' : intensity > 0.4 ? '#ff6b35' : '#ffb800';
          const radius = 6 + intensity * 18;
          return (
            <CircleMarker
              key={e.id}
              center={[e.lat, e.lng]}
              radius={radius}
              pathOptions={{ color, fillColor: color, fillOpacity: 0.75, weight: 1.5 }}
            >
              <Popup>
                <div style={{ background: '#0d1f3c', color: '#e8f4ff', padding: '8px', borderRadius: '8px' }}>
                  <div style={{ fontWeight: 600 }}>{e.region}</div>
                  <div style={{ color, fontSize: 13 }}>FRP: {e.frp} MW</div>
                  <div style={{ color: '#7ba3c8', fontSize: 11 }}>
                    {e.biome} · {e.area} ha · {e.confidence}% conf.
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
