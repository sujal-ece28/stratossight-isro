import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { FireMap } from '@/components/maps/FireMap';
import { FireCard } from '@/components/cards/FireCard';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/sections/Tabs';
import { fireEvents } from '@/data';
import type { FireEvent } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const tabs = [
  { key: 'map', label: 'Fire Map' },
  { key: 'cards', label: 'Event Cards' },
  { key: 'table', label: 'Data Table' },
];

const columns = [
  { key: 'region', label: 'Region' },
  { key: 'biome', label: 'Biome' },
  { key: 'frp', label: 'FRP (MW)', render: (r: FireEvent) => <span className="font-mono text-[#ff6b35]">{r.frp}</span> },
  { key: 'brightness', label: 'Brightness (K)', render: (r: FireEvent) => r.brightness },
  { key: 'area', label: 'Area (ha)', render: (r: FireEvent) => r.area },
  {
    key: 'confidence', label: 'Confidence',
    render: (r: FireEvent) => {
      const v = r.confidence >= 85 ? 'success' : r.confidence >= 70 ? 'warning' : 'danger';
      return <Badge variant={v as 'success' | 'warning' | 'danger'}>{r.confidence}%</Badge>;
    }
  },
];

export default function FireAnalyticsPage() {
  const totalFRP = fireEvents.reduce((s, e) => s + e.frp, 0).toFixed(1);
  const totalArea = fireEvents.reduce((s, e) => s + e.area, 0);
  const avgConf = Math.round(fireEvents.reduce((s, e) => s + e.confidence, 0) / fireEvents.length);

  const frpData = fireEvents.map(e => ({ name: e.region, frp: e.frp }));

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Fire Events', value: fireEvents.length, color: '#ff4757' },
          { label: 'Total FRP', value: `${totalFRP} MW`, color: '#ff6b35' },
          { label: 'Total Area', value: `${totalArea} ha`, color: '#ffb800' },
          { label: 'Avg Confidence', value: `${avgConf}%`, color: '#00e5a0' },
        ].map(s => (
          <div key={s.label} className="glass rounded-xl p-4 border border-[rgba(255,107,53,0.15)]">
            <div className="text-xs text-[#7ba3c8] mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* FRP chart */}
      <Card>
        <CardHeader>
          <CardTitle>Fire Radiative Power by Region</CardTitle>
          <span className="text-xs text-[#4a6a8a]">VIIRS · MODIS</span>
        </CardHeader>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={frpData} margin={{ top: 5, right: 5, bottom: 20, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,200,255,0.06)" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#4a6a8a', fontSize: 10 }} tickLine={false} axisLine={false} angle={-20} textAnchor="end" />
            <YAxis tick={{ fill: '#4a6a8a', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ background: '#0d1f3c', border: '1px solid rgba(255,107,53,0.3)', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: '#e8f4ff' }}
              itemStyle={{ color: '#ff6b35' }}
            />
            <Bar dataKey="frp" radius={[4, 4, 0, 0]}>
              {frpData.map((_, i) => (
                <Cell key={i} fill={`hsl(${20 - i * 3}, 90%, ${55 + i * 2}%)`} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Tabs tabs={tabs}>
        {(active) => (
          <>
            {active === 'map' && (
              <Card>
                <CardHeader>
                  <CardTitle>Active Fire Map</CardTitle>
                  <span className="text-xs text-[#4a6a8a]">VIIRS 375m · MODIS 1km</span>
                </CardHeader>
                <FireMap events={fireEvents} height="450px" />
              </Card>
            )}
            {active === 'cards' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {fireEvents.map((e, i) => <FireCard key={e.id} event={e} index={i} />)}
              </div>
            )}
            {active === 'table' && (
              <Card>
                <CardHeader><CardTitle>Fire Event Data</CardTitle></CardHeader>
                <Table columns={columns as Parameters<typeof Table>[0]['columns']} data={fireEvents as unknown as Record<string, unknown>[]} />
              </Card>
            )}
          </>
        )}
      </Tabs>
    </div>
  );
}
