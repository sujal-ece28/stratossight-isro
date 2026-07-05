import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { HCHOHeatmap } from '@/components/maps/HCHOHeatmap';
import { HotspotCard } from '@/components/cards/HotspotCard';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/sections/Tabs';
import { hchoHotspots, timeSeriesData } from '@/data';
import { getRiskColor } from '@/utils';
import type { HCHOHotspot } from '@/types';

const tabs = [
  { key: 'map', label: 'Heatmap' },
  { key: 'list', label: 'Hotspot List' },
  { key: 'table', label: 'Data Table' },
];

const riskVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  low: 'success', medium: 'warning', high: 'danger', critical: 'danger',
};

const columns = [
  { key: 'region', label: 'Region' },
  { key: 'concentration', label: 'HCHO (ppb)', render: (r: HCHOHotspot) => <span className="font-mono">{r.concentration}</span> },
  { key: 'area', label: 'Area (km²)', render: (r: HCHOHotspot) => r.area },
  {
    key: 'intensity', label: 'Intensity',
    render: (r: HCHOHotspot) => (
      <div className="flex items-center gap-2">
        <div className="w-16 h-1.5 bg-[rgba(0,200,255,0.08)] rounded-full overflow-hidden">
          <div className="h-full rounded-full" style={{ width: `${r.intensity * 100}%`, background: getRiskColor(r.riskLevel) }} />
        </div>
        <span className="text-xs">{(r.intensity * 100).toFixed(0)}%</span>
      </div>
    )
  },
  {
    key: 'riskLevel', label: 'Risk',
    render: (r: HCHOHotspot) => <Badge variant={riskVariant[r.riskLevel]}>{r.riskLevel}</Badge>
  },
];

export default function HCHOHotspotsPage() {
  const criticalCount = hchoHotspots.filter(h => h.riskLevel === 'critical').length;
  const avgConc = (hchoHotspots.reduce((s, h) => s + h.concentration, 0) / hchoHotspots.length).toFixed(1);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Hotspots', value: hchoHotspots.length, color: '#ffb800' },
          { label: 'Critical Zones', value: criticalCount, color: '#ff4757' },
          { label: 'Avg Concentration', value: `${avgConc} ppb`, color: '#00c8ff' },
          { label: 'Total Area Affected', value: `${hchoHotspots.reduce((s, h) => s + h.area, 0)} km²`, color: '#ff6b35' },
        ].map(s => (
          <div key={s.label} className="glass rounded-xl p-4 border border-[rgba(0,200,255,0.1)]">
            <div className="text-xs text-[#7ba3c8] mb-1">{s.label}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* HCHO trend */}
      <Card>
        <CardHeader>
          <CardTitle>HCHO Concentration Trend (24h)</CardTitle>
          <span className="text-xs text-[#4a6a8a]">National average · ppb</span>
        </CardHeader>
        <TimeSeriesChart data={timeSeriesData.hcho} color="#ffb800" label="HCHO" height={180} />
      </Card>

      <Tabs tabs={tabs}>
        {(active) => (
          <>
            {active === 'map' && (
              <Card>
                <CardHeader>
                  <CardTitle>HCHO Hotspot Heatmap</CardTitle>
                  <span className="text-xs text-[#4a6a8a]">Sentinel-5P TROPOMI · Column density</span>
                </CardHeader>
                <HCHOHeatmap hotspots={hchoHotspots} height="450px" />
              </Card>
            )}
            {active === 'list' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {hchoHotspots.map((h, i) => <HotspotCard key={h.id} hotspot={h} index={i} />)}
              </div>
            )}
            {active === 'table' && (
              <Card>
                <CardHeader><CardTitle>Hotspot Data</CardTitle></CardHeader>
                <Table columns={columns as Parameters<typeof Table>[0]['columns']} data={hchoHotspots as unknown as Record<string, unknown>[]} />
              </Card>
            )}
          </>
        )}
      </Tabs>
    </div>
  );
}
