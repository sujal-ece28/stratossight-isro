import { motion } from 'framer-motion';
import { Satellite, Globe, Database, Cpu, Shield, Zap } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const dataSources = [
  { name: 'Sentinel-5P', instrument: 'TROPOMI', agency: 'ESA', params: 'NO₂, O₃, SO₂, HCHO, CO, CH₄', resolution: '3.5 × 5.5 km', revisit: 'Daily' },
  { name: 'MODIS Terra/Aqua', instrument: 'MODIS', agency: 'NASA', params: 'AOD, Fire, Land Surface', resolution: '250m–1km', revisit: '1–2 days' },
  { name: 'VIIRS', instrument: 'VIIRS', agency: 'NASA/NOAA', params: 'Fire, Aerosol, Surface Reflectance', resolution: '375m', revisit: 'Daily' },
  { name: 'INSAT-3DR', instrument: 'Imager', agency: 'ISRO', params: 'Cloud, Water Vapor, SST', resolution: '1–4 km', revisit: '30 min' },
];

const features = [
  { icon: Satellite, title: 'Multi-Satellite Fusion', desc: 'Combines data from Sentinel-5P, MODIS, VIIRS, and INSAT for comprehensive coverage' },
  { icon: Cpu, title: 'AI-Powered Estimation', desc: 'Machine learning models estimate surface AQI from satellite column measurements' },
  { icon: Globe, title: 'Real-Time Processing', desc: 'Near-real-time data ingestion and processing with 15-minute refresh cycles' },
  { icon: Database, title: 'Historical Archive', desc: 'Access to years of historical satellite data for trend analysis and research' },
  { icon: Shield, title: 'Quality Assured', desc: 'Rigorous quality control and validation against ground-truth measurements' },
  { icon: Zap, title: 'High Performance', desc: 'Optimized data pipeline handling millions of satellite observations daily' },
];

export default function AboutPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4">
          <Satellite size={28} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gradient mb-3">StratosSight</h1>
        <p className="text-[#7ba3c8] max-w-2xl mx-auto">
          An AI-powered satellite air quality intelligence platform that estimates Surface AQI,
          detects HCHO hotspots, visualizes biomass burning events, and provides interactive
          geospatial analytics using multi-satellite data fusion.
        </p>
      </motion.div>

      {/* Features */}
      <div>
        <h2 className="text-sm font-semibold text-[#7ba3c8] uppercase tracking-wider mb-4">Platform Capabilities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-5"
            >
              <div className="w-9 h-9 rounded-lg bg-[rgba(0,200,255,0.1)] flex items-center justify-center mb-3">
                <Icon size={16} className="text-[#00c8ff]" />
              </div>
              <h3 className="text-sm font-semibold text-[#e8f4ff] mb-1">{title}</h3>
              <p className="text-xs text-[#7ba3c8]">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Data sources */}
      <div>
        <h2 className="text-sm font-semibold text-[#7ba3c8] uppercase tracking-wider mb-4">Data Sources</h2>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgba(0,200,255,0.12)]">
                  {['Satellite', 'Instrument', 'Agency', 'Parameters', 'Resolution', 'Revisit'].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-[#7ba3c8] font-medium text-xs uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataSources.map(s => (
                  <tr key={s.name} className="border-b border-[rgba(0,200,255,0.06)] hover:bg-[rgba(0,200,255,0.03)]">
                    <td className="py-3 px-4 font-medium text-[#00c8ff]">{s.name}</td>
                    <td className="py-3 px-4 text-[#e8f4ff]">{s.instrument}</td>
                    <td className="py-3 px-4 text-[#7ba3c8]">{s.agency}</td>
                    <td className="py-3 px-4 text-[#7ba3c8] text-xs">{s.params}</td>
                    <td className="py-3 px-4 text-[#e8f4ff]">{s.resolution}</td>
                    <td className="py-3 px-4 text-[#00e5a0]">{s.revisit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Tech stack */}
      <div>
        <h2 className="text-sm font-semibold text-[#7ba3c8] uppercase tracking-wider mb-4">Technology Stack</h2>
        <div className="flex flex-wrap gap-2">
          {['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Leaflet', 'Recharts', 'Sentinel-5P API', 'NASA FIRMS', 'ISRO MOSDAC'].map(t => (
            <span key={t} className="px-3 py-1.5 glass rounded-lg text-xs text-[#00c8ff] border border-[rgba(0,200,255,0.2)]">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
