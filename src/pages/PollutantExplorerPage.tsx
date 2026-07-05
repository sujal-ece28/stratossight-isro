import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { PollutantCard } from '@/components/cards/PollutantCard';
import { PollutantRadar } from '@/components/charts/PollutantRadar';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { PollutantSelector } from '@/components/sections/PollutantSelector';
import { pollutants, timeSeriesData } from '@/data';

const pollutantColors: Record<string, string> = {
  'PM₂.₅': '#ff6b35',
  'PM₁₀': '#ffb800',
  'NO₂': '#00c8ff',
  'O₃': '#00e5a0',
  'CO': '#6699ff',
  'SO₂': '#ff4757',
  'HCHO': '#c084fc',
};

const seriesMap: Record<string, string> = {
  'PM₂.₅': 'pm25',
  'NO₂': 'no2',
  'O₃': 'o3',
  'HCHO': 'hcho',
};

export default function PollutantExplorerPage() {
  const [selected, setSelected] = useState(['PM₂.₅', 'NO₂']);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Pollutant cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {pollutants.map((p, i) => <PollutantCard key={p.name} pollutant={p} index={i} />)}
      </div>

      {/* Radar + selector */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Pollutant Profile (% of safe limit)</CardTitle>
          </CardHeader>
          <PollutantRadar data={pollutants} height={300} />
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Trend Comparison</CardTitle>
          </CardHeader>
          <div className="mb-4">
            <PollutantSelector
              pollutants={pollutants.map(p => p.symbol)}
              selected={selected}
              onChange={setSelected}
              colors={pollutantColors}
            />
          </div>
          {selected.map(sym => {
            const key = seriesMap[sym];
            if (!key || !timeSeriesData[key]) return null;
            return (
              <div key={sym} className="mb-4">
                <div className="text-xs text-[#7ba3c8] mb-2">{sym}</div>
                <TimeSeriesChart
                  data={timeSeriesData[key]}
                  color={pollutantColors[sym] ?? '#00c8ff'}
                  label={sym}
                  height={120}
                />
              </div>
            );
          })}
        </Card>
      </div>

      {/* Safe limit comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Current vs Safe Limits</CardTitle>
          <span className="text-xs text-[#4a6a8a]">WHO guidelines</span>
        </CardHeader>
        <div className="space-y-4">
          {pollutants.map(p => {
            const pct = Math.min((p.value / p.safeLimit) * 100, 150);
            const isOver = p.value > p.safeLimit;
            const color = isOver ? '#ff4757' : pct > 70 ? '#ffb800' : '#00e5a0';
            return (
              <div key={p.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#e8f4ff] font-medium">{p.symbol}</span>
                  <span className="text-[#7ba3c8]">
                    {p.value} / {p.safeLimit} {p.unit}
                    {isOver && <span className="ml-2 text-[#ff4757]">⚠ Exceeds limit</span>}
                  </span>
                </div>
                <div className="h-2 bg-[rgba(0,200,255,0.08)] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${Math.min(pct, 100)}%`, background: `linear-gradient(90deg, ${color}80, ${color})` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
