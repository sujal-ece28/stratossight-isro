import { motion } from 'framer-motion';
import { Wind, Flame, Activity, Satellite, AlertTriangle, TrendingUp } from 'lucide-react';
import { MetricCard } from '@/components/cards/MetricCard';
import { AQICard } from '@/components/cards/AQICard';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { AQIBarChart } from '@/components/charts/AQIBarChart';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { AQIMap } from '@/components/maps/AQIMap';
import { aqiReadings, timeSeriesData, fireEvents, hchoHotspots } from '@/data';

const metrics = [
  { label: 'Avg National AQI', value: 124, unit: '', change: 8.2, trend: 'up' as const, color: 'orange' as const, icon: <Wind size={14} /> },
  { label: 'Active Fire Events', value: fireEvents.length, unit: '', change: -12.4, trend: 'down' as const, color: 'red' as const, icon: <Flame size={14} /> },
  { label: 'HCHO Hotspots', value: hchoHotspots.length, unit: '', change: 5.1, trend: 'up' as const, color: 'orange' as const, icon: <Activity size={14} /> },
  { label: 'Satellites Active', value: 8, unit: '', change: 0, trend: 'stable' as const, color: 'cyan' as const, icon: <Satellite size={14} /> },
  { label: 'Critical Zones', value: 3, unit: '', change: 50, trend: 'up' as const, color: 'red' as const, icon: <AlertTriangle size={14} /> },
  { label: 'Data Coverage', value: '94.2', unit: '%', change: 1.3, trend: 'up' as const, color: 'green' as const, icon: <TrendingUp size={14} /> },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((m, i) => <MetricCard key={m.label} {...m} index={i} />)}
      </div>

      {/* Map + AQI trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Live AQI Map — India</CardTitle>
              <span className="text-xs text-[#4a6a8a]">Sentinel-5P · 15 min refresh</span>
            </CardHeader>
            <AQIMap readings={aqiReadings} height="380px" />
          </Card>
        </div>
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>AQI Trend (24h)</CardTitle>
            </CardHeader>
            <TimeSeriesChart data={timeSeriesData.aqi} color="#00c8ff" label="AQI" height={200} />
            <div className="mt-4 space-y-2">
              {[
                { label: 'Peak AQI', value: '187', color: '#ff4757' },
                { label: 'Min AQI', value: '78', color: '#00e5a0' },
                { label: 'Avg AQI', value: '124', color: '#ffb800' },
              ].map(s => (
                <div key={s.label} className="flex justify-between text-xs">
                  <span className="text-[#7ba3c8]">{s.label}</span>
                  <span className="font-semibold" style={{ color: s.color }}>{s.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* City AQI + PM2.5 trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>City AQI Comparison</CardTitle>
          </CardHeader>
          <AQIBarChart data={aqiReadings} height={260} />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>PM₂.₅ Trend (24h)</CardTitle>
          </CardHeader>
          <TimeSeriesChart data={timeSeriesData.pm25} color="#ff6b35" label="PM2.5" height={260} />
        </Card>
      </div>

      {/* Top AQI cities */}
      <div>
        <h2 className="text-sm font-semibold text-[#7ba3c8] uppercase tracking-wider mb-4">Top Monitored Cities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {aqiReadings.slice(0, 8).map((r, i) => <AQICard key={r.id} reading={r} index={i} />)}
        </div>
      </div>
    </div>
  );
}
