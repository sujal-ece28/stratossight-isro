import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils';

interface Tab {
  key: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  children: (activeTab: string) => React.ReactNode;
  className?: string;
}

export function Tabs({ tabs, defaultTab, children, className }: TabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.key);

  return (
    <div className={className}>
      <div className="flex gap-1 p-1 glass rounded-xl mb-5 w-fit">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={cn(
              'relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200',
              active === tab.key ? 'text-[#e8f4ff]' : 'text-[#7ba3c8] hover:text-[#e8f4ff]'
            )}
          >
            {active === tab.key && (
              <motion.div
                layoutId="tabBg"
                className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/15 rounded-lg border border-[rgba(0,200,255,0.2)]"
                transition={{ duration: 0.2 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {tab.icon}
              {tab.label}
            </span>
          </button>
        ))}
      </div>
      {children(active)}
    </div>
  );
}
