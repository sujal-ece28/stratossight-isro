import { motion } from 'framer-motion';
import { getAQICategory, getAQIColor, formatRelativeTime } from '@/utils';
import type { AQIReading } from '@/types';
import { MapPin, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface AQICardProps {
  reading: AQIReading;
  index?: number;
  onClick?: () => void;
}

export function AQICard({ reading, index = 0, onClick }: AQICardProps) {
  const category = getAQICategory(reading.aqi);
  const color = getAQIColor(reading.aqi);
  const TrendIcon = reading.trend === 'up' ? TrendingUp : reading.trend === 'down' ? TrendingDown : Minus;
  const trendColor = reading.trend === 'up' ? '#ff4757' : reading.trend === 'down' ? '#00e5a0' : '#7ba3c8';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ y: -3, scale: 1.01 }}
      onClick={onClick}
      className="glass rounded-xl p-5 cursor-pointer hover:border-[rgba(0,200,255,0.25)] transition-all duration-200 group"
      style={{ borderColor: `${color}22` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-1.5 text-[#7ba3c8] text-xs mb-1">
            <MapPin size={11} />
            <span>{reading.location}</span>
          </div>
          <div className="text-3xl font-bold tabular-nums" style={{ color }}>{reading.aqi}</div>
          <div className="text-xs mt-0.5" style={{ color }}>{category}</div>
        </div>
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ background: `${color}20`, border: `2px solid ${color}40`, color }}
        >
          AQI
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        {[
          { label: 'PM₂.₅', value: reading.pm25, unit: 'μg' },
          { label: 'NO₂', value: reading.no2, unit: 'μg' },
          { label: 'O₃', value: reading.o3, unit: 'μg' },
        ].map(m => (
          <div key={m.label} className="bg-[rgba(0,200,255,0.04)] rounded-lg p-2">
            <div className="text-[#4a6a8a]">{m.label}</div>
            <div className="text-[#e8f4ff] font-medium">{m.value.toFixed(1)}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-3 text-xs text-[#4a6a8a]">
        <span>{formatRelativeTime(reading.timestamp)}</span>
        <div className="flex items-center gap-1" style={{ color: trendColor }}>
          <TrendIcon size={11} />
          <span className="capitalize">{reading.trend}</span>
        </div>
      </div>
    </motion.div>
  );
}
