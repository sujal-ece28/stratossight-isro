import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { Footer } from './Footer';

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Mission Control', subtitle: 'Real-time satellite air quality intelligence' },
  '/surface-aqi': { title: 'Surface AQI', subtitle: 'Estimated ground-level air quality index from satellite data' },
  '/hcho-hotspots': { title: 'HCHO Hotspots', subtitle: 'Formaldehyde concentration detection and mapping' },
  '/fire-analytics': { title: 'Fire Analytics', subtitle: 'Biomass burning events and fire radiative power' },
  '/pollutant-explorer': { title: 'Pollutant Explorer', subtitle: 'Multi-pollutant analysis and comparison' },
  '/historical-trends': { title: 'Historical Trends', subtitle: 'Long-term air quality trend analysis' },
  '/geospatial': { title: 'Geospatial View', subtitle: 'Interactive satellite data visualization' },
  '/about': { title: 'About StratosSight', subtitle: 'Platform overview and data sources' },
  '/docs': { title: 'Documentation', subtitle: 'API reference and integration guides' },
};

export function AppLayout() {
  const location = useLocation();
  const meta = pageMeta[location.pathname] ?? { title: 'StratosSight', subtitle: '' };

  return (
    <div className="flex h-screen overflow-hidden bg-[#050d1a]">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar title={meta.title} subtitle={meta.subtitle} />
        <main className="flex-1 overflow-y-auto bg-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="p-6 min-h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </div>
  );
}
