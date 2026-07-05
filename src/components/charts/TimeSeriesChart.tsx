import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import type { TimeSeriesPoint } from '@/types';

interface TimeSeriesChartProps {
  data: TimeSeriesPoint[];
  color?: string;
  label?: string;
  height?: number;
  gradient?: boolean;
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-bright rounded-lg px-3 py-2 text-xs">
      <div className="text-[#7ba3c8] mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="text-[#e8f4ff] font-medium">{p.value.toFixed(2)}</div>
      ))}
    </div>
  );
}

export function TimeSeriesChart({ data, color = '#00c8ff', label = 'Value', height = 200, gradient = true }: TimeSeriesChartProps) {
  const formatted = data.map(d => ({
    time: new Date(d.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    [label]: parseFloat(d.value.toFixed(2)),
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={formatted} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
        <defs>
          <linearGradient id={`grad-${label}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,200,255,0.06)" />
        <XAxis dataKey="time" tick={{ fill: '#4a6a8a', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
        <YAxis tick={{ fill: '#4a6a8a', fontSize: 10 }} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey={label}
          stroke={color}
          strokeWidth={2}
          fill={gradient ? `url(#grad-${label})` : 'none'}
          dot={false}
          activeDot={{ r: 4, fill: color, stroke: '#050d1a', strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
