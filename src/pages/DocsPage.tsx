import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Tabs } from '@/components/sections/Tabs';
import { Badge } from '@/components/ui/Badge';
import { ChevronDown, ChevronRight } from 'lucide-react';

const tabs = [
  { key: 'overview', label: 'Overview' },
  { key: 'api', label: 'API Reference' },
  { key: 'data', label: 'Data Formats' },
];

const endpoints = [
  { method: 'GET', path: '/api/v1/aqi', desc: 'Get current AQI readings for all monitored locations', params: 'lat, lng, radius' },
  { method: 'GET', path: '/api/v1/aqi/history', desc: 'Get historical AQI data for a location', params: 'lat, lng, start, end' },
  { method: 'GET', path: '/api/v1/hcho/hotspots', desc: 'Get active HCHO hotspots', params: 'bbox, min_intensity' },
  { method: 'GET', path: '/api/v1/fires', desc: 'Get active fire events', params: 'bbox, min_frp, confidence' },
  { method: 'GET', path: '/api/v1/pollutants', desc: 'Get pollutant concentrations', params: 'lat, lng, pollutant' },
  { method: 'POST', path: '/api/v1/predict/aqi', desc: 'Predict AQI for a location using AI model', params: 'lat, lng, timestamp' },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[rgba(0,200,255,0.08)] last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between py-4 text-left text-sm text-[#e8f4ff] hover:text-[#00c8ff] transition-colors"
      >
        <span>{q}</span>
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {open && <p className="pb-4 text-sm text-[#7ba3c8]">{a}</p>}
    </div>
  );
}

export default function DocsPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <Tabs tabs={tabs}>
        {(active) => (
          <>
            {active === 'overview' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader><CardTitle>Getting Started</CardTitle></CardHeader>
                  <div className="space-y-4 text-sm text-[#7ba3c8]">
                    <p>StratosSight provides real-time and historical air quality data derived from satellite observations. The platform integrates data from multiple satellite missions to provide comprehensive air quality intelligence.</p>
                    <div className="glass rounded-lg p-4 font-mono text-xs text-[#00c8ff]">
                      <div className="text-[#4a6a8a] mb-2"># Quick start</div>
                      <div>const response = await fetch('https://api.stratossight.io/v1/aqi');</div>
                      <div>const data = await response.json();</div>
                    </div>
                  </div>
                </Card>

                <Card>
                  <CardHeader><CardTitle>Frequently Asked Questions</CardTitle></CardHeader>
                  <div>
                    {[
                      { q: 'How accurate is the satellite-estimated AQI?', a: 'Our AI model achieves R² > 0.85 correlation with ground-truth measurements. Accuracy varies by region and atmospheric conditions.' },
                      { q: 'How often is data updated?', a: 'Sentinel-5P data is updated daily. MODIS and VIIRS fire data is updated every 3-6 hours. The dashboard refreshes every 15 minutes.' },
                      { q: 'What is the spatial resolution?', a: 'Sentinel-5P TROPOMI provides 3.5×5.5 km resolution. MODIS provides 250m-1km. VIIRS provides 375m for fire detection.' },
                      { q: 'Can I access historical data?', a: 'Yes, historical data is available from 2018 onwards via the API. The dashboard shows the last 30 days by default.' },
                      { q: 'What does HCHO indicate?', a: 'Formaldehyde (HCHO) is a proxy for VOC emissions from biomass burning, vegetation, and industrial sources. High concentrations indicate active burning or industrial activity.' },
                    ].map(faq => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
                  </div>
                </Card>
              </div>
            )}

            {active === 'api' && (
              <Card>
                <CardHeader>
                  <CardTitle>API Endpoints</CardTitle>
                  <Badge variant="info">v1.0</Badge>
                </CardHeader>
                <div className="space-y-3">
                  {endpoints.map(ep => (
                    <div key={ep.path} className="glass rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant={ep.method === 'GET' ? 'success' : 'info'}>{ep.method}</Badge>
                        <code className="text-sm text-[#00c8ff] font-mono">{ep.path}</code>
                      </div>
                      <p className="text-xs text-[#7ba3c8] mb-2">{ep.desc}</p>
                      <div className="text-xs text-[#4a6a8a]">
                        <span className="text-[#7ba3c8]">Params: </span>{ep.params}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {active === 'data' && (
              <div className="space-y-4">
                <Card>
                  <CardHeader><CardTitle>AQI Response Format</CardTitle></CardHeader>
                  <pre className="text-xs text-[#00c8ff] font-mono bg-[rgba(0,200,255,0.04)] rounded-lg p-4 overflow-x-auto">
{`{
  "id": "string",
  "location": "string",
  "lat": number,
  "lng": number,
  "aqi": number,
  "pm25": number,    // μg/m³
  "pm10": number,    // μg/m³
  "no2": number,     // μg/m³
  "o3": number,      // μg/m³
  "co": number,      // mg/m³
  "so2": number,     // μg/m³
  "timestamp": "ISO 8601",
  "source": "satellite" | "ground"
}`}
                  </pre>
                </Card>
                <Card>
                  <CardHeader><CardTitle>Fire Event Format</CardTitle></CardHeader>
                  <pre className="text-xs text-[#ff6b35] font-mono bg-[rgba(255,107,53,0.04)] rounded-lg p-4 overflow-x-auto">
{`{
  "id": "string",
  "lat": number,
  "lng": number,
  "brightness": number,  // Kelvin
  "frp": number,         // MW - Fire Radiative Power
  "confidence": number,  // 0-100%
  "detectedAt": "ISO 8601",
  "region": "string",
  "biome": "string",
  "area": number         // hectares
}`}
                  </pre>
                </Card>
              </div>
            )}
          </>
        )}
      </Tabs>
    </div>
  );
}
