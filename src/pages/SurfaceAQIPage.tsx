import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { AQIMap } from '@/components/maps/AQIMap';
import { AQIBarChart } from '@/components/charts/AQIBarChart';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { AQICard } from '@/components/cards/AQICard';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/sections/Tabs';
import { TimelineSlider } from '@/components/sections/TimelineSlider';
import { aqiReadings, timeSeriesData } from '@/data';
import { getAQICategory, getAQIColor } from '@/utils';
import type { AQIReading } from '@/types';

const tabs = [
  { key: 'map', label: 'Map View' },
  { key: 'chart', label: 'Chart View' },
  { key: 'table', label: 'Table View' },
];

const columns = [
  { key: 'location', label: 'Location' },
  {
    key: 'aqi', label: 'AQI',
    render: (r: AQIReading) => (
      <span className="font-bold tabular-nums" style={{ color: getAQIColor(r.aqi) }}>{r.aqi}</span>
    )
  },
  {
    key: 'category', label: 'Category',
    render: (r: AQIReading) => {
      const cat = getAQICategory(r.aqi);
      const v = r.aqi <= 50 ? 'success' : r.aqi <= 100 ? 'warning' : 'danger';
      return <Badge variant={v as 'success' | 'warning' | 'danger'}>{cat}</Badge>;
    }
  },
  { key: 'pm25', label: 'PM₂.₅', render: (r: AQIReading) => `${r.pm25} μg/m³` },
  { key: 'no2', label: 'NO₂', render: (r: AQIReading) => `${r.no2} μg/m³` },
  { key: 'o3', label: 'O₃', render: (r: AQIReading) => `${r.o3} μg/m³` },
  {
    key: 'source', label: 'Source',
    render: (r: AQIReading) => <Badge variant="info">{r.source}</Badge>
  },
];

export default function SurfaceAQIPage() {
  const [timeSlot, setTimeSlot] = useState(12);
  const timeLabels = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Stations Monitored', value: aqiReadings.length, color: '#00c8ff' },
          { label: 'Avg AQI', value: Math.round(aqiReadings.reduce((s, r) => s + r.aqi, 0) / aqiReadings.length), color: '#ffb800' },
          { label: 'Max AQI', value: Math.max(...aqiReadings.map(r => r.aqi)), color: '#ff4757' },
          { label: 'Good Air Quality', value: `${aqiReadings.filter(r => r.aqi <= 100).length}/${aqiReadings.length}`, color: '#00e5a0' },
        ].map((s, i) => (
          <div key={s.label} className="glass rounded-xl p-4 border border-[rgba(0,200,255,0.1)]">
            <div className="text-xs text-[#7ba3c8] mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Time Selection</CardTitle>
        </CardHeader>
        <TimelineSlider value={timeSlot} onChange={setTimeSlot} labels={timeLabels} />
      </Card>

      {/* Main content tabs */}
      <Tabs tabs={tabs}>
        {(active) => (
          <>
            {active === 'map' && (
              <Card>
                <CardHeader>
                  <CardTitle>Surface AQI Map — {timeLabels[timeSlot]} IST</CardTitle>
                  <span className="text-xs text-[#4a6a8a]">Estimated from satellite column data</span>
                </CardHeader>
                <AQIMap readings={aqiReadings} height="450px" />
              </Card>
            )}
            {active === 'chart' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader><CardTitle>AQI by City</CardTitle></CardHeader>
                  <AQIBarChart data={aqiReadings} height={300} />
                </Card>
                <Card>
                  <CardHeader><CardTitle>AQI Trend (24h)</CardTitle></CardHeader>
                  <TimeSeriesChart data={timeSeriesData.aqi} color="#00c8ff" label="AQI" height={300} />
                </Card>
              </div>
            )}
            {active === 'table' && (
              <Card>
                <CardHeader><CardTitle>All Readings</CardTitle></CardHeader>
                <Table columns={columns as Parameters<typeof Table>[0]['columns']} data={aqiReadings as unknown as Record<string, unknown>[]} />
              </Card>
            )}
          </>
        )}
      </Tabs>

      {/* City cards */}
      <div>
        <h2 className="text-sm font-semibold text-[#7ba3c8] uppercase tracking-wider mb-4">All Monitored Cities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {aqiReadings.map((r, i) => <AQICard key={r.id} reading={r} index={i} />)}
        </div>
      </div>
    </div>
  );
}
