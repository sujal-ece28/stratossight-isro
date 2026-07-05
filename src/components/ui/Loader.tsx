import { motion } from 'framer-motion';

export function Loader() {
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[200px]">
      <div className="relative">
        <motion.div
          className="w-12 h-12 rounded-full border-2 border-[rgba(0,200,255,0.2)] border-t-[#00c8ff]"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border-2 border-[rgba(0,102,255,0.2)] border-b-[#0066ff]"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-[#050d1a] flex items-center justify-center z-50">
      <div className="text-center space-y-4">
        <Loader />
        <p className="text-[#7ba3c8] text-sm animate-pulse">Loading satellite data...</p>
      </div>
    </div>
  );
}
