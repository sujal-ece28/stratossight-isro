import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip
} from 'recharts';
import type { PollutantData } from '@/types';

interface PollutantRadarProps {
  data: PollutantData[];
  height?: number;
}

export function PollutantRadar({ data, height = 280 }: PollutantRadarProps) {
  const chartData = data.map(p => ({
    subject: p.symbol,
    value: Math.min((p.value / p.safeLimit) * 100, 150),
    fullMark: 150,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={chartData}>
        <PolarGrid stroke="rgba(0,200,255,0.1)" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#7ba3c8', fontSize: 11 }} />
        <Tooltip
          contentStyle={{ background: '#0d1f3c', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: '#e8f4ff' }}
          itemStyle={{ color: '#00c8ff' }}
        formatter={(v) => [`${Number(v).toFixed(0)}% of limit`, 'Level']}
        />
        <Radar
          name="Pollutant"
          dataKey="value"
          stroke="#00c8ff"
          fill="#00c8ff"
          fillOpacity={0.15}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
