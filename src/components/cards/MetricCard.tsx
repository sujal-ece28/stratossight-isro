import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/utils';
import type { StatCard } from '@/types';

const colorMap = {
  cyan: { text: 'text-[#00c8ff]', bg: 'bg-[rgba(0,200,255,0.1)]', border: 'border-[rgba(0,200,255,0.2)]' },
  blue: { text: 'text-[#6699ff]', bg: 'bg-[rgba(0,102,255,0.1)]', border: 'border-[rgba(0,102,255,0.2)]' },
  green: { text: 'text-[#00e5a0]', bg: 'bg-[rgba(0,229,160,0.1)]', border: 'border-[rgba(0,229,160,0.2)]' },
  orange: { text: 'text-[#ffb800]', bg: 'bg-[rgba(255,184,0,0.1)]', border: 'border-[rgba(255,184,0,0.2)]' },
  red: { text: 'text-[#ff4757]', bg: 'bg-[rgba(255,71,87,0.1)]', border: 'border-[rgba(255,71,87,0.2)]' },
};

interface MetricCardProps extends Omit<StatCard, 'icon'> {
  index?: number;
  icon?: React.ReactNode;
}

export function MetricCard({ label, value, unit, change, trend, icon, color = 'cyan', index = 0 }: MetricCardProps) {
  const colors = colorMap[color];
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-[#ff4757]' : trend === 'down' ? 'text-[#00e5a0]' : 'text-[#7ba3c8]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -2 }}
      className={cn('glass rounded-xl p-5 border', colors.border, 'hover:border-opacity-50 transition-all duration-200')}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-medium text-[#7ba3c8] uppercase tracking-wider">{label}</span>
        {icon && (
          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', colors.bg)}>
            <span className={colors.text}>{icon}</span>
          </div>
        )}
      </div>
      <div className="flex items-end gap-2">
        <span className={cn('text-2xl font-bold tabular-nums', colors.text)}>{value}</span>
        {unit && <span className="text-sm text-[#7ba3c8] mb-0.5">{unit}</span>}
      </div>
      {change !== undefined && (
        <div className={cn('flex items-center gap-1 mt-2 text-xs', trendColor)}>
          <TrendIcon size={12} />
          <span>{Math.abs(change).toFixed(1)}% from yesterday</span>
        </div>
      )}
    </motion.div>
  );
}
