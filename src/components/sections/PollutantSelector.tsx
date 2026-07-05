import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils';

interface PollutantSelectorProps {
  pollutants: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  colors?: Record<string, string>;
}

export function PollutantSelector({ pollutants, selected, onChange, colors = {} }: PollutantSelectorProps) {
  const toggle = (p: string) => {
    onChange(selected.includes(p) ? selected.filter(s => s !== p) : [...selected, p]);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {pollutants.map(p => {
        const active = selected.includes(p);
        const color = colors[p] ?? '#00c8ff';
        return (
          <motion.button
            key={p}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => toggle(p)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150',
              active
                ? 'text-[#e8f4ff]'
                : 'text-[#7ba3c8] border-[rgba(0,200,255,0.12)] hover:border-[rgba(0,200,255,0.25)]'
            )}
            style={active ? { background: `${color}20`, borderColor: `${color}50`, color } : {}}
          >
            {p}
          </motion.button>
        );
      })}
    </div>
  );
}
