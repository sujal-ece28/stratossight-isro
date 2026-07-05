import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Wind, Flame, FlaskConical, TrendingUp, Info, BookOpen,
  Satellite, ChevronLeft, ChevronRight, Activity, Map
} from 'lucide-react';
import { cn } from '@/utils';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Surface AQI', path: '/surface-aqi', icon: Wind },
  { label: 'HCHO Hotspots', path: '/hcho-hotspots', icon: Activity },
  { label: 'Fire Analytics', path: '/fire-analytics', icon: Flame },
  { label: 'Pollutant Explorer', path: '/pollutant-explorer', icon: FlaskConical },
  { label: 'Historical Trends', path: '/historical-trends', icon: TrendingUp },
  { label: 'Geospatial View', path: '/geospatial', icon: Map },
  { label: 'About', path: '/about', icon: Info },
  { label: 'Documentation', path: '/docs', icon: BookOpen },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex flex-col h-screen bg-[#0a1628] border-r border-[rgba(0,200,255,0.1)] shrink-0 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-[rgba(0,200,255,0.1)] shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0">
          <Satellite size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <span className="text-sm font-bold text-gradient whitespace-nowrap">StratosSight</span>
              <p className="text-[10px] text-[#4a6a8a] whitespace-nowrap">AI Satellite Platform</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
        <div className="space-y-1 px-2">
          {navItems.map(({ label, path, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <NavLink key={path} to={path}>
                <motion.div
                  whileHover={{ x: 2 }}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group',
                    active
                      ? 'bg-gradient-to-r from-cyan-500/15 to-blue-600/10 border border-[rgba(0,200,255,0.2)] text-[#00c8ff]'
                      : 'text-[#7ba3c8] hover:text-[#e8f4ff] hover:bg-[rgba(0,200,255,0.06)]'
                  )}
                >
                  <Icon size={16} className="shrink-0" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-sm font-medium whitespace-nowrap overflow-hidden"
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {active && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="ml-auto w-1 h-4 rounded-full bg-[#00c8ff] shrink-0"
                    />
                  )}
                </motion.div>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(c => !c)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-[#0a1628] border border-[rgba(0,200,255,0.2)] flex items-center justify-center text-[#7ba3c8] hover:text-[#00c8ff] transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Status */}
      <div className="px-4 py-3 border-t border-[rgba(0,200,255,0.1)] shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00e5a0] animate-pulse shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-[#7ba3c8] whitespace-nowrap"
              >
                Live · 8 satellites
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}
