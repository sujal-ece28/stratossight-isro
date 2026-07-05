import { Satellite, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[rgba(0,200,255,0.1)] py-4 px-6 flex items-center justify-between text-xs text-[#4a6a8a]">
      <div className="flex items-center gap-2">
        <Satellite size={12} className="text-[#00c8ff]" />
        <span>StratosSight © 2025 · AI Satellite Air Quality Platform</span>
      </div>
      <div className="flex items-center gap-4">
        <span>Data: Sentinel-5P · MODIS · VIIRS</span>
        <a href="#" className="flex items-center gap-1 hover:text-[#00c8ff] transition-colors">
          <ExternalLink size={12} /> GitHub
        </a>
        <a href="#" className="flex items-center gap-1 hover:text-[#00c8ff] transition-colors">
          <ExternalLink size={12} /> API Docs
        </a>
      </div>
    </footer>
  );
}
