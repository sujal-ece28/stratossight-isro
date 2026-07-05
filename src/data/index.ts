import type { AQIReading, HCHOHotspot, FireEvent, PollutantData, TimeSeriesPoint, DeviceReading } from '@/types';

export const aqiReadings: AQIReading[] = [
  { id: '1', location: 'Delhi NCR', lat: 28.6139, lng: 77.2090, aqi: 187, pm25: 89.4, pm10: 142.1, no2: 67.3, o3: 44.2, co: 1.8, so2: 22.1, timestamp: '2025-01-15T08:00:00Z', trend: 'up', source: 'satellite' },
  { id: '2', location: 'Mumbai', lat: 19.0760, lng: 72.8777, aqi: 112, pm25: 45.2, pm10: 78.3, no2: 38.1, o3: 52.4, co: 0.9, so2: 14.2, timestamp: '2025-01-15T08:00:00Z', trend: 'down', source: 'satellite' },
  { id: '3', location: 'Bengaluru', lat: 12.9716, lng: 77.5946, aqi: 78, pm25: 28.1, pm10: 52.4, no2: 24.6, o3: 38.9, co: 0.6, so2: 8.4, timestamp: '2025-01-15T08:00:00Z', trend: 'stable', source: 'satellite' },
  { id: '4', location: 'Chennai', lat: 13.0827, lng: 80.2707, aqi: 95, pm25: 36.8, pm10: 64.2, no2: 31.4, o3: 41.7, co: 0.7, so2: 11.3, timestamp: '2025-01-15T08:00:00Z', trend: 'up', source: 'satellite' },
  { id: '5', location: 'Kolkata', lat: 22.5726, lng: 88.3639, aqi: 156, pm25: 72.3, pm10: 118.6, no2: 54.8, o3: 36.2, co: 1.4, so2: 18.7, timestamp: '2025-01-15T08:00:00Z', trend: 'up', source: 'satellite' },
  { id: '6', location: 'Hyderabad', lat: 17.3850, lng: 78.4867, aqi: 88, pm25: 32.4, pm10: 58.1, no2: 27.9, o3: 43.5, co: 0.7, so2: 9.8, timestamp: '2025-01-15T08:00:00Z', trend: 'down', source: 'satellite' },
  { id: '7', location: 'Pune', lat: 18.5204, lng: 73.8567, aqi: 102, pm25: 41.2, pm10: 71.8, no2: 35.6, o3: 47.3, co: 0.8, so2: 12.6, timestamp: '2025-01-15T08:00:00Z', trend: 'stable', source: 'satellite' },
  { id: '8', location: 'Ahmedabad', lat: 23.0225, lng: 72.5714, aqi: 134, pm25: 58.7, pm10: 96.4, no2: 46.2, o3: 39.8, co: 1.1, so2: 16.4, timestamp: '2025-01-15T08:00:00Z', trend: 'up', source: 'satellite' },
  { id: '9', location: 'Jaipur', lat: 26.9124, lng: 75.7873, aqi: 143, pm25: 64.1, pm10: 108.3, no2: 49.7, o3: 37.4, co: 1.2, so2: 17.8, timestamp: '2025-01-15T08:00:00Z', trend: 'up', source: 'satellite' },
  { id: '10', location: 'Lucknow', lat: 26.8467, lng: 80.9462, aqi: 168, pm25: 78.9, pm10: 128.4, no2: 58.3, o3: 33.6, co: 1.6, so2: 20.4, timestamp: '2025-01-15T08:00:00Z', trend: 'up', source: 'satellite' },
];

export const hchoHotspots: HCHOHotspot[] = [
  { id: 'h1', lat: 28.4, lng: 77.1, intensity: 0.92, concentration: 8.4, area: 124, detectedAt: '2025-01-15T06:00:00Z', region: 'Indo-Gangetic Plain', riskLevel: 'critical' },
  { id: 'h2', lat: 22.3, lng: 88.1, intensity: 0.74, concentration: 6.2, area: 87, detectedAt: '2025-01-15T06:00:00Z', region: 'West Bengal', riskLevel: 'high' },
  { id: 'h3', lat: 19.2, lng: 72.9, intensity: 0.58, concentration: 4.8, area: 62, detectedAt: '2025-01-15T06:00:00Z', region: 'Maharashtra Coast', riskLevel: 'high' },
  { id: 'h4', lat: 26.5, lng: 80.7, intensity: 0.81, concentration: 7.1, area: 103, detectedAt: '2025-01-15T06:00:00Z', region: 'Uttar Pradesh', riskLevel: 'critical' },
  { id: 'h5', lat: 23.1, lng: 72.6, intensity: 0.45, concentration: 3.6, area: 48, detectedAt: '2025-01-15T06:00:00Z', region: 'Gujarat Industrial', riskLevel: 'medium' },
  { id: 'h6', lat: 13.1, lng: 80.3, intensity: 0.38, concentration: 2.9, area: 34, detectedAt: '2025-01-15T06:00:00Z', region: 'Tamil Nadu Coast', riskLevel: 'medium' },
];

export const fireEvents: FireEvent[] = [
  { id: 'f1', lat: 30.2, lng: 76.8, brightness: 342, frp: 28.4, confidence: 91, detectedAt: '2025-01-15T04:30:00Z', region: 'Punjab', biome: 'Cropland', area: 340 },
  { id: 'f2', lat: 29.8, lng: 77.4, brightness: 318, frp: 22.1, confidence: 87, detectedAt: '2025-01-15T04:45:00Z', region: 'Haryana', biome: 'Cropland', area: 280 },
  { id: 'f3', lat: 24.6, lng: 93.2, brightness: 389, frp: 41.7, confidence: 94, detectedAt: '2025-01-15T05:00:00Z', region: 'Manipur', biome: 'Tropical Forest', area: 520 },
  { id: 'f4', lat: 25.1, lng: 92.8, brightness: 356, frp: 33.2, confidence: 89, detectedAt: '2025-01-15T05:15:00Z', region: 'Assam', biome: 'Tropical Forest', area: 410 },
  { id: 'f5', lat: 21.4, lng: 82.6, brightness: 298, frp: 18.6, confidence: 82, detectedAt: '2025-01-15T05:30:00Z', region: 'Chhattisgarh', biome: 'Dry Deciduous', area: 190 },
  { id: 'f6', lat: 20.8, lng: 85.1, brightness: 312, frp: 21.4, confidence: 85, detectedAt: '2025-01-15T05:45:00Z', region: 'Odisha', biome: 'Dry Deciduous', area: 230 },
  { id: 'f7', lat: 15.4, lng: 75.2, brightness: 276, frp: 14.8, confidence: 78, detectedAt: '2025-01-15T06:00:00Z', region: 'Karnataka', biome: 'Savanna', area: 145 },
  { id: 'f8', lat: 11.2, lng: 76.8, brightness: 264, frp: 12.3, confidence: 74, detectedAt: '2025-01-15T06:15:00Z', region: 'Kerala', biome: 'Tropical Forest', area: 98 },
];

export const pollutants: PollutantData[] = [
  { name: 'PM2.5', symbol: 'PM₂.₅', value: 58.4, unit: 'μg/m³', trend: 'up', change: 12.3, safeLimit: 25, description: 'Fine particulate matter from combustion and industrial sources' },
  { name: 'PM10', symbol: 'PM₁₀', value: 94.2, unit: 'μg/m³', trend: 'up', change: 8.7, safeLimit: 50, description: 'Coarse particulate matter from dust and construction' },
  { name: 'NO2', symbol: 'NO₂', value: 42.6, unit: 'μg/m³', trend: 'down', change: -4.2, safeLimit: 40, description: 'Nitrogen dioxide from vehicle emissions and power plants' },
  { name: 'O3', symbol: 'O₃', value: 38.9, unit: 'μg/m³', trend: 'stable', change: 0.8, safeLimit: 100, description: 'Ground-level ozone formed by photochemical reactions' },
  { name: 'CO', symbol: 'CO', value: 1.2, unit: 'mg/m³', trend: 'down', change: -0.3, safeLimit: 10, description: 'Carbon monoxide from incomplete combustion' },
  { name: 'SO2', symbol: 'SO₂', value: 16.8, unit: 'μg/m³', trend: 'up', change: 3.1, safeLimit: 20, description: 'Sulfur dioxide from coal burning and smelting' },
  { name: 'HCHO', symbol: 'HCHO', value: 5.4, unit: 'ppb', trend: 'up', change: 1.8, safeLimit: 8, description: 'Formaldehyde from biomass burning and industrial processes' },
];

export const deviceReadings: DeviceReading[] = [
  { deviceId: 'SAT-001', name: 'Sentinel-5P Node Alpha', region: 'North India', lat: 28.6, lng: 77.2, readings: { pm25: 89.4, no2: 67.3, o3: 44.2, hcho: 8.4 }, lastSeen: '2025-01-15T08:00:00Z', status: 'active' },
  { deviceId: 'SAT-002', name: 'Sentinel-5P Node Beta', region: 'East India', lat: 22.5, lng: 88.3, readings: { pm25: 72.3, no2: 54.8, o3: 36.2, hcho: 6.2 }, lastSeen: '2025-01-15T08:00:00Z', status: 'active' },
  { deviceId: 'SAT-003', name: 'MODIS Terra Node', region: 'West India', lat: 19.0, lng: 72.8, readings: { pm25: 45.2, no2: 38.1, o3: 52.4, hcho: 4.8 }, lastSeen: '2025-01-15T07:45:00Z', status: 'active' },
  { deviceId: 'SAT-004', name: 'MODIS Aqua Node', region: 'South India', lat: 12.9, lng: 77.5, readings: { pm25: 28.1, no2: 24.6, o3: 38.9, hcho: 2.1 }, lastSeen: '2025-01-15T07:30:00Z', status: 'active' },
  { deviceId: 'SAT-005', name: 'VIIRS Node Gamma', region: 'Central India', lat: 21.1, lng: 81.6, readings: { pm25: 52.6, no2: 41.2, o3: 40.1, hcho: 3.9 }, lastSeen: '2025-01-15T06:00:00Z', status: 'inactive' },
];

function generateTimeSeries(baseValue: number, points: number, variance: number): TimeSeriesPoint[] {
  const now = new Date('2025-01-15T08:00:00Z');
  return Array.from({ length: points }, (_, i) => {
    const t = new Date(now.getTime() - (points - i) * 3600000);
    const noise = (Math.random() - 0.5) * variance;
    const trend = Math.sin(i / points * Math.PI) * variance * 0.5;
    return { timestamp: t.toISOString(), value: Math.max(0, baseValue + noise + trend) };
  });
}

export const timeSeriesData: Record<string, TimeSeriesPoint[]> = {
  pm25: generateTimeSeries(58, 24, 20),
  no2: generateTimeSeries(42, 24, 15),
  o3: generateTimeSeries(39, 24, 12),
  hcho: generateTimeSeries(5.4, 24, 2),
  aqi: generateTimeSeries(130, 24, 40),
};

export const historicalAQI: Record<string, TimeSeriesPoint[]> = {
  delhi: generateTimeSeries(180, 30, 50),
  mumbai: generateTimeSeries(110, 30, 30),
  bengaluru: generateTimeSeries(75, 30, 20),
  kolkata: generateTimeSeries(155, 30, 45),
};
