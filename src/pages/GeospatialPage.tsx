import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { AQIMap } from '@/components/maps/AQIMap';
import { HCHOHeatmap } from '@/components/maps/HCHOHeatmap';
import { FireMap } from '@/components/maps/FireMap';
import { Tabs } from '@/components/sections/Tabs';
import { aqiReadings, hchoHotspots, fireEvents } from '@/data';
import { Wind, Activity, Flame } from 'lucide-react';

const tabs = [
  { key: 'aqi', label: 'AQI Layer', icon: <Wind size={13} /> },
  { key: 'hcho', label: 'HCHO Layer', icon: <Activity size={13} /> },
  { key: 'fire', label: 'Fire Layer', icon: <Flame size={13} /> },
];

export default function GeospatialPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="glass rounded-xl p-4 border border-[rgba(0,200,255,0.12)]">
        <p className="text-sm text-[#7ba3c8]">
          Interactive geospatial visualization of satellite-derived air quality data.
          Switch between layers to explore AQI, HCHO hotspots, and active fire events across India.
        </p>
      </div>

      <Tabs tabs={tabs}>
        {(active) => (
          <Card>
            <CardHeader>
              <CardTitle>
                {active === 'aqi' && 'Surface AQI — Satellite Estimated'}
                {active === 'hcho' && 'HCHO Concentration Hotspots'}
                {active === 'fire' && 'Active Fire Events — VIIRS/MODIS'}
              </CardTitle>
              <span className="text-xs text-[#4a6a8a]">
                {active === 'aqi' && `${aqiReadings.length} stations`}
                {active === 'hcho' && `${hchoHotspots.length} hotspots`}
                {active === 'fire' && `${fireEvents.length} events`}
              </span>
            </CardHeader>
            {active === 'aqi' && <AQIMap readings={aqiReadings} height="550px" />}
            {active === 'hcho' && <HCHOHeatmap hotspots={hchoHotspots} height="550px" />}
            {active === 'fire' && <FireMap events={fireEvents} height="550px" />}
          </Card>
        )}
      </Tabs>

      {/* Legend */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle>AQI Scale</CardTitle></CardHeader>
          <div className="space-y-2">
            {[
              { label: 'Good', range: '0–50', color: '#00e5a0' },
              { label: 'Moderate', range: '51–100', color: '#ffb800' },
              { label: 'Unhealthy (Sensitive)', range: '101–150', color: '#ff6b35' },
              { label: 'Unhealthy', range: '151–200', color: '#ff4757' },
              { label: 'Very Unhealthy', range: '201–300', color: '#c0392b' },
              { label: 'Hazardous', range: '300+', color: '#8e44ad' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3 text-xs">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: s.color }} />
                <span className="text-[#e8f4ff]">{s.label}</span>
                <span className="text-[#4a6a8a] ml-auto">{s.range}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader><CardTitle>HCHO Risk Levels</CardTitle></CardHeader>
          <div className="space-y-2">
            {[
              { label: 'Low', range: '< 2 ppb', color: '#00e5a0' },
              { label: 'Medium', range: '2–4 ppb', color: '#ffb800' },
              { label: 'High', range: '4–7 ppb', color: '#ff6b35' },
              { label: 'Critical', range: '> 7 ppb', color: '#ff4757' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3 text-xs">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: s.color }} />
                <span className="text-[#e8f4ff]">{s.label}</span>
                <span className="text-[#4a6a8a] ml-auto">{s.range}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader><CardTitle>Fire Intensity (FRP)</CardTitle></CardHeader>
          <div className="space-y-2">
            {[
              { label: 'Low', range: '< 20 MW', color: '#ffb800' },
              { label: 'Moderate', range: '20–35 MW', color: '#ff6b35' },
              { label: 'High', range: '> 35 MW', color: '#ff4757' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3 text-xs">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: s.color }} />
                <span className="text-[#e8f4ff]">{s.label}</span>
                <span className="text-[#4a6a8a] ml-auto">{s.range}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
