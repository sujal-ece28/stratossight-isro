import { Bell, Search, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useState } from 'react';

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export function Topbar({ title, subtitle }: TopbarProps) {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <header className="h-16 border-b border-[rgba(0,200,255,0.1)] flex items-center justify-between px-6 bg-[#0a1628]/50 backdrop-blur-sm shrink-0">
      <div>
        <h1 className="text-lg font-semibold text-[#e8f4ff]">{title}</h1>
        {subtitle && <p className="text-xs text-[#7ba3c8]">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a6a8a]" />
          <input
            type="text"
            placeholder="Search locations..."
            className="w-48 pl-8 pr-3 py-1.5 text-sm bg-[rgba(0,200,255,0.05)] border border-[rgba(0,200,255,0.12)] rounded-lg text-[#e8f4ff] placeholder-[#4a6a8a] focus:outline-none focus:border-[rgba(0,200,255,0.3)] transition-colors"
          />
        </div>

        <Badge variant="success" className="hidden sm:flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00e5a0] animate-pulse" />
          Live
        </Badge>

        <Button variant="ghost" size="icon" onClick={handleRefresh}>
          <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
        </Button>

        <Button variant="ghost" size="icon" className="relative">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#ff4757]" />
        </Button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
          IS
        </div>
      </div>
    </header>
  );
}
