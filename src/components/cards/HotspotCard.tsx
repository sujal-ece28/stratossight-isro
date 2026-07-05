import { motion } from 'framer-motion';
import { getRiskColor, formatRelativeTime } from '@/utils';
import type { HCHOHotspot } from '@/types';
import { AlertTriangle, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface HotspotCardProps {
  hotspot: HCHOHotspot;
  index?: number;
}

const riskVariant: Record<string, 'success' | 'warning' | 'danger' | 'default'> = {
  low: 'success', medium: 'warning', high: 'danger', critical: 'danger',
};

export function HotspotCard({ hotspot, index = 0 }: HotspotCardProps) {
  const color = getRiskColor(hotspot.riskLevel);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="glass rounded-xl p-4 border hover:border-[rgba(0,200,255,0.2)] transition-all duration-200"
      style={{ borderColor: `${color}22` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
            <AlertTriangle size={14} style={{ color }} />
          </div>
          <div>
            <div className="text-sm font-medium text-[#e8f4ff]">{hotspot.region}</div>
            <div className="flex items-center gap-1 text-xs text-[#4a6a8a]">
              <MapPin size={10} />
              <span>{hotspot.lat.toFixed(2)}°N, {hotspot.lng.toFixed(2)}°E</span>
            </div>
          </div>
        </div>
        <Badge variant={riskVariant[hotspot.riskLevel]}>{hotspot.riskLevel}</Badge>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="bg-[rgba(0,200,255,0.04)] rounded-lg p-2">
          <div className="text-[#4a6a8a]">Concentration</div>
          <div className="text-[#e8f4ff] font-semibold">{hotspot.concentration} ppb</div>
        </div>
        <div className="bg-[rgba(0,200,255,0.04)] rounded-lg p-2">
          <div className="text-[#4a6a8a]">Area</div>
          <div className="text-[#e8f4ff] font-semibold">{hotspot.area} km²</div>
        </div>
        <div className="bg-[rgba(0,200,255,0.04)] rounded-lg p-2">
          <div className="text-[#4a6a8a]">Intensity</div>
          <div className="font-semibold" style={{ color }}>{(hotspot.intensity * 100).toFixed(0)}%</div>
        </div>
      </div>

      <div className="mt-3">
        <div className="flex justify-between text-xs text-[#4a6a8a] mb-1">
          <span>Intensity</span>
          <span>{(hotspot.intensity * 100).toFixed(0)}%</span>
        </div>
        <div className="h-1.5 bg-[rgba(0,200,255,0.08)] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${hotspot.intensity * 100}%` }}
            transition={{ delay: index * 0.05 + 0.3, duration: 0.6 }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
          />
        </div>
      </div>

      <div className="mt-2 text-xs text-[#4a6a8a]">Detected {formatRelativeTime(hotspot.detectedAt)}</div>
    </motion.div>
  );
}
