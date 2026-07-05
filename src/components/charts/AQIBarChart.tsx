import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { getAQIColor } from '@/utils';
import type { AQIReading } from '@/types';

interface AQIBarChartProps {
  data: AQIReading[];
  height?: number;
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { payload: AQIReading; value: number }[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-bright rounded-lg px-3 py-2 text-xs space-y-1">
      <div className="text-[#e8f4ff] font-medium">{d.location}</div>
      <div style={{ color: getAQIColor(d.aqi) }}>AQI: {d.aqi}</div>
      <div className="text-[#7ba3c8]">PM₂.₅: {d.pm25} μg/m³</div>
    </div>
  );
}

export function AQIBarChart({ data, height = 280 }: AQIBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 5, right: 5, bottom: 20, left: -20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,200,255,0.06)" vertical={false} />
        <XAxis
          dataKey="location"
          tick={{ fill: '#4a6a8a', fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          angle={-30}
          textAnchor="end"
        />
        <YAxis tick={{ fill: '#4a6a8a', fontSize: 10 }} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,200,255,0.04)' }} />
        <Bar dataKey="aqi" radius={[4, 4, 0, 0]}>
          {data.map((entry) => (
            <Cell key={entry.id} fill={getAQIColor(entry.aqi)} fillOpacity={0.85} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
