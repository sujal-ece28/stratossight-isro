import { motion } from 'framer-motion';
import type { PollutantData } from '@/types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface PollutantCardProps {
  pollutant: PollutantData;
  index?: number;
}

export function PollutantCard({ pollutant, index = 0 }: PollutantCardProps) {
  const pct = Math.min((pollutant.value / pollutant.safeLimit) * 100, 150);
  const isOver = pollutant.value > pollutant.safeLimit;
  const barColor = isOver ? '#ff4757' : pct > 70 ? '#ffb800' : '#00e5a0';
  const TrendIcon = pollutant.trend === 'up' ? TrendingUp : pollutant.trend === 'down' ? TrendingDown : Minus;
  const trendColor = pollutant.trend === 'up' ? '#ff4757' : pollutant.trend === 'down' ? '#00e5a0' : '#7ba3c8';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -2 }}
      className="glass rounded-xl p-5 hover:border-[rgba(0,200,255,0.2)] transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-lg font-bold text-[#e8f4ff]">{pollutant.symbol}</div>
          <div className="text-xs text-[#7ba3c8]">{pollutant.name}</div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold tabular-nums" style={{ color: barColor }}>
            {pollutant.value}
          </div>
          <div className="text-xs text-[#4a6a8a]">{pollutant.unit}</div>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs text-[#4a6a8a] mb-1">
          <span>vs safe limit ({pollutant.safeLimit} {pollutant.unit})</span>
          <span style={{ color: barColor }}>{pct.toFixed(0)}%</span>
        </div>
        <div className="h-1.5 bg-[rgba(0,200,255,0.08)] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(pct, 100)}%` }}
            transition={{ delay: index * 0.05 + 0.3, duration: 0.7, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${barColor}80, ${barColor})` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className="text-[#4a6a8a] line-clamp-1">{pollutant.description}</span>
        <div className="flex items-center gap-1 shrink-0 ml-2" style={{ color: trendColor }}>
          <TrendIcon size={11} />
          <span>{Math.abs(pollutant.change).toFixed(1)}</span>
        </div>
      </div>
    </motion.div>
  );
}
