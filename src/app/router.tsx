import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import LandingPage from '@/pages/LandingPage';
import DashboardPage from '@/pages/DashboardPage';
import SurfaceAQIPage from '@/pages/SurfaceAQIPage';
import HCHOHotspotsPage from '@/pages/HCHOHotspotsPage';
import FireAnalyticsPage from '@/pages/FireAnalyticsPage';
import PollutantExplorerPage from '@/pages/PollutantExplorerPage';
import HistoricalTrendsPage from '@/pages/HistoricalTrendsPage';
import GeospatialPage from '@/pages/GeospatialPage';
import AboutPage from '@/pages/AboutPage';
import DocsPage from '@/pages/DocsPage';
import NotFoundPage from '@/pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'landing', element: <LandingPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'surface-aqi', element: <SurfaceAQIPage /> },
      { path: 'hcho-hotspots', element: <HCHOHotspotsPage /> },
      { path: 'fire-analytics', element: <FireAnalyticsPage /> },
      { path: 'pollutant-explorer', element: <PollutantExplorerPage /> },
      { path: 'historical-trends', element: <HistoricalTrendsPage /> },
      { path: 'geospatial', element: <GeospatialPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'docs', element: <DocsPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
