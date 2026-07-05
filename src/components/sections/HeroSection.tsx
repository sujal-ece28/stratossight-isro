import { motion } from 'framer-motion';
import { Satellite, Wind, Activity, Flame, TrendingUp, ArrowRight, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

const features = [
  { icon: Wind, title: 'Surface AQI Estimation', desc: 'AI-powered ground-level AQI from Sentinel-5P satellite data', path: '/surface-aqi', color: '#00c8ff' },
  { icon: Activity, title: 'HCHO Hotspot Detection', desc: 'Real-time formaldehyde concentration mapping and risk assessment', path: '/hcho-hotspots', color: '#ffb800' },
  { icon: Flame, title: 'Fire Analytics', desc: 'Biomass burning detection with fire radiative power analysis', path: '/fire-analytics', color: '#ff6b35' },
  { icon: TrendingUp, title: 'Historical Trends', desc: 'Long-term air quality trend analysis and forecasting', path: '/historical-trends', color: '#00e5a0' },
  { icon: Globe, title: 'Geospatial View', desc: 'Interactive satellite data visualization on live maps', path: '/geospatial', color: '#6699ff' },
];

export function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      {/* Hero */}
      <div className="relative text-center py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[rgba(0,200,255,0.2)] text-xs text-[#00c8ff] mb-6"
        >
          <Satellite size={12} />
          <span>Powered by Sentinel-5P · MODIS · VIIRS</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00e5a0] animate-pulse" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-5xl md:text-6xl font-bold mb-4"
        >
          <span className="text-gradient">StratosSight</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-lg text-[#7ba3c8] max-w-2xl mx-auto mb-8"
        >
          AI-powered satellite air quality intelligence platform. Monitor surface AQI,
          detect HCHO hotspots, and track biomass burning events in real-time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex items-center justify-center gap-4"
        >
          <Link to="/dashboard">
            <Button variant="primary" size="lg">
              Open Dashboard <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/docs">
            <Button variant="secondary" size="lg">Documentation</Button>
          </Link>
        </motion.div>
      </div>

      {/* Feature grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {features.map(({ icon: Icon, title, desc, path, color }, i) => (
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i + 0.4, duration: 0.4 }}
            whileHover={{ y: -4 }}
          >
            <Link to={path}>
              <div className="glass rounded-xl p-5 h-full hover:border-[rgba(0,200,255,0.25)] transition-all duration-200 group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${color}18` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <h3 className="text-sm font-semibold text-[#e8f4ff] mb-1">{title}</h3>
                <p className="text-xs text-[#7ba3c8]">{desc}</p>
                <div className="flex items-center gap-1 mt-3 text-xs" style={{ color }}>
                  <span>Explore</span>
                  <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
