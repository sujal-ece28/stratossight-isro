import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { MultiLineChart } from '@/components/charts/MultiLineChart';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { PollutantSelector } from '@/components/sections/PollutantSelector';
import { historicalAQI, timeSeriesData } from '@/data';

const cityColors: Record<string, string> = {
  delhi: '#ff4757',
  mumbai: '#00c8ff',
  bengaluru: '#00e5a0',
  kolkata: '#ffb800',
};

const cities = ['delhi', 'mumbai', 'bengaluru', 'kolkata'];
const cityLabels: Record<string, string> = {
  delhi: 'Delhi', mumbai: 'Mumbai', bengaluru: 'Bengaluru', kolkata: 'Kolkata',
};

export default function HistoricalTrendsPage() {
  const [selectedCities, setSelectedCities] = useState(['delhi', 'mumbai']);

  const series = selectedCities.map(c => ({
    key: cityLabels[c],
    data: historicalAQI[c],
    color: cityColors[c],
  }));

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* City selector */}
      <Card>
        <CardHeader>
          <CardTitle>City Selection</CardTitle>
        </CardHeader>
        <PollutantSelector
          pollutants={cities}
          selected={selectedCities}
          onChange={setSelectedCities}
          colors={cityColors}
        />
      </Card>

      {/* Multi-city AQI trend */}
      <Card>
        <CardHeader>
          <CardTitle>30-Day AQI Trend Comparison</CardTitle>
          <span className="text-xs text-[#4a6a8a]">Daily average · Satellite estimated</span>
        </CardHeader>
        <MultiLineChart series={series} height={320} />
      </Card>

      {/* Individual pollutant trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[
          { key: 'pm25', label: 'PM₂.₅ Trend (24h)', color: '#ff6b35', unit: 'μg/m³' },
          { key: 'no2', label: 'NO₂ Trend (24h)', color: '#00c8ff', unit: 'μg/m³' },
          { key: 'o3', label: 'O₃ Trend (24h)', color: '#00e5a0', unit: 'μg/m³' },
          { key: 'hcho', label: 'HCHO Trend (24h)', color: '#c084fc', unit: 'ppb' },
        ].map(({ key, label, color, unit }) => (
          <Card key={key}>
            <CardHeader>
              <CardTitle>{label}</CardTitle>
              <span className="text-xs text-[#4a6a8a]">{unit}</span>
            </CardHeader>
            <TimeSeriesChart data={timeSeriesData[key]} color={color} label={key.toUpperCase()} height={200} />
          </Card>
        ))}
      </div>

      {/* Stats table */}
      <Card>
        <CardHeader>
          <CardTitle>30-Day Statistics</CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[rgba(0,200,255,0.12)]">
                {['City', 'Avg AQI', 'Max AQI', 'Min AQI', 'Trend', 'Days > 100'].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-[#7ba3c8] font-medium text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cities.map(c => {
                const data = historicalAQI[c];
                const values = data.map(d => d.value);
                const avg = Math.round(values.reduce((s, v) => s + v, 0) / values.length);
                const max = Math.round(Math.max(...values));
                const min = Math.round(Math.min(...values));
                const bad = values.filter(v => v > 100).length;
                const trend = values[values.length - 1] > values[0] ? '↑' : '↓';
                const trendColor = trend === '↑' ? '#ff4757' : '#00e5a0';
                return (
                  <tr key={c} className="border-b border-[rgba(0,200,255,0.06)] hover:bg-[rgba(0,200,255,0.03)]">
                    <td className="py-3 px-4 font-medium" style={{ color: cityColors[c] }}>{cityLabels[c]}</td>
                    <td className="py-3 px-4 text-[#e8f4ff]">{avg}</td>
                    <td className="py-3 px-4 text-[#ff4757]">{max}</td>
                    <td className="py-3 px-4 text-[#00e5a0]">{min}</td>
                    <td className="py-3 px-4 font-bold" style={{ color: trendColor }}>{trend}</td>
                    <td className="py-3 px-4 text-[#ffb800]">{bad}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
