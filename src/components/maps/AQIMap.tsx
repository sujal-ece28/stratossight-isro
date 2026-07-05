import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import type { AQIReading } from '@/types';
import { getAQIColor, getAQICategory } from '@/utils';

interface AQIMapProps {
  readings: AQIReading[];
  center?: [number, number];
  zoom?: number;
  height?: string;
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => { map.setView(center, zoom); }, [center, zoom, map]);
  return null;
}

export function AQIMap({ readings, center = [22.5, 80.0], zoom = 5, height = '400px' }: AQIMapProps) {
  return (
    <div style={{ height }} className="rounded-xl overflow-hidden border border-[rgba(0,200,255,0.12)]">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%', background: '#050d1a' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />
        <MapController center={center} zoom={zoom} />
        {readings.map(r => {
          const color = getAQIColor(r.aqi);
          const radius = 8 + (r.aqi / 300) * 20;
          return (
            <CircleMarker
              key={r.id}
              center={[r.lat, r.lng]}
              radius={radius}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: 0.7,
                weight: 2,
                opacity: 0.9,
              }}
            >
              <Popup className="aqi-popup">
                <div style={{ background: '#0d1f3c', color: '#e8f4ff', padding: '8px', borderRadius: '8px', minWidth: '140px' }}>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{r.location}</div>
                  <div style={{ color, fontSize: 20, fontWeight: 700 }}>AQI {r.aqi}</div>
                  <div style={{ color: '#7ba3c8', fontSize: 11 }}>{getAQICategory(r.aqi)}</div>
                  <div style={{ marginTop: 6, fontSize: 11, color: '#7ba3c8' }}>
                    PM₂.₅: {r.pm25} μg/m³<br />
                    NO₂: {r.no2} μg/m³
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
