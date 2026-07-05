import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import type { TimeSeriesPoint } from '@/types';

interface MultiLineChartProps {
  series: { key: string; data: TimeSeriesPoint[]; color: string }[];
  height?: number;
}

export function MultiLineChart({ series, height = 280 }: MultiLineChartProps) {
  const allTimes = series[0]?.data.map(d =>
    new Date(d.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
  ) ?? [];

  const merged = allTimes.map((time, i) => {
    const point: Record<string, string | number> = { time };
    series.forEach(s => { point[s.key] = parseFloat((s.data[i]?.value ?? 0).toFixed(1)); });
    return point;
  });

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={merged} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,200,255,0.06)" />
        <XAxis dataKey="time" tick={{ fill: '#4a6a8a', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
        <YAxis tick={{ fill: '#4a6a8a', fontSize: 10 }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: '#0d1f3c', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: '#7ba3c8' }}
        />
        <Legend wrapperStyle={{ fontSize: 11, color: '#7ba3c8' }} />
        {series.map(s => (
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            stroke={s.color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, stroke: '#050d1a', strokeWidth: 2 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
