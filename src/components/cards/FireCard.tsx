import { motion } from 'framer-motion';
import type { FireEvent } from '@/types';
import { Flame, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { formatRelativeTime } from '@/utils';

interface FireCardProps {
  event: FireEvent;
  index?: number;
}

function getConfidenceVariant(c: number): 'success' | 'warning' | 'danger' {
  if (c >= 85) return 'success';
  if (c >= 70) return 'warning';
  return 'danger';
}

export function FireCard({ event, index = 0 }: FireCardProps) {
  const intensity = Math.min(event.frp / 50, 1);
  const color = intensity > 0.7 ? '#ff4757' : intensity > 0.4 ? '#ff6b35' : '#ffb800';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="glass rounded-xl p-4 border border-[rgba(255,107,53,0.15)] hover:border-[rgba(255,107,53,0.3)] transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[rgba(255,107,53,0.15)] flex items-center justify-center">
            <Flame size={14} style={{ color }} />
          </div>
          <div>
            <div className="text-sm font-medium text-[#e8f4ff]">{event.region}</div>
            <div className="text-xs text-[#4a6a8a]">{event.biome}</div>
          </div>
        </div>
        <Badge variant={getConfidenceVariant(event.confidence)}>{event.confidence}% conf.</Badge>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs mb-3">
        <div className="bg-[rgba(255,107,53,0.06)] rounded-lg p-2">
          <div className="text-[#4a6a8a]">FRP</div>
          <div className="font-semibold" style={{ color }}>{event.frp} MW</div>
        </div>
        <div className="bg-[rgba(255,107,53,0.06)] rounded-lg p-2">
          <div className="text-[#4a6a8a]">Brightness</div>
          <div className="text-[#e8f4ff] font-semibold">{event.brightness} K</div>
        </div>
        <div className="bg-[rgba(255,107,53,0.06)] rounded-lg p-2">
          <div className="text-[#4a6a8a]">Area</div>
          <div className="text-[#e8f4ff] font-semibold">{event.area} ha</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#4a6a8a]">
        <div className="flex items-center gap-1">
          <MapPin size={10} />
          <span>{event.lat.toFixed(1)}°N, {event.lng.toFixed(1)}°E</span>
        </div>
        <span>{formatRelativeTime(event.detectedAt)}</span>
      </div>
    </motion.div>
  );
}
