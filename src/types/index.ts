export interface AQIReading {
  id: string;
  location: string;
  lat: number;
  lng: number;
  aqi: number;
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  co: number;
  so2: number;
  timestamp: string;
  trend: 'up' | 'down' | 'stable';
  source: 'satellite' | 'ground';
}

export interface HCHOHotspot {
  id: string;
  lat: number;
  lng: number;
  intensity: number; // 0-1
  concentration: number; // ppb
  area: number; // km²
  detectedAt: string;
  region: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

export interface FireEvent {
  id: string;
  lat: number;
  lng: number;
  brightness: number;
  frp: number; // Fire Radiative Power MW
  confidence: number; // %
  detectedAt: string;
  region: string;
  biome: string;
  area: number; // ha
}

export interface PollutantData {
  name: string;
  symbol: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  change: number;
  safeLimit: number;
  description: string;
}

export interface TimeSeriesPoint {
  timestamp: string;
  value: number;
}

export interface DeviceReading {
  deviceId: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  readings: Record<string, number>;
  lastSeen: string;
  status: 'active' | 'inactive';
}

export interface StatCard {
  label: string;
  value: string | number;
  unit?: string;
  change?: number;
  trend?: 'up' | 'down' | 'stable';
  icon?: React.ReactNode;
  color?: 'cyan' | 'blue' | 'green' | 'orange' | 'red';
}

export type AQICategory = 'Good' | 'Moderate' | 'Unhealthy for Sensitive' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}
