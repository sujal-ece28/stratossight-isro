import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Satellite } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#050d1a] flex items-center justify-center bg-grid">
      <div className="text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-8xl font-bold text-gradient mb-2">404</div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-[rgba(0,200,255,0.2)] flex items-center justify-center mx-auto mb-4">
            <Satellite size={28} className="text-[#00c8ff]" />
          </div>
          <h1 className="text-2xl font-semibold text-[#e8f4ff] mb-2">Signal Lost</h1>
          <p className="text-[#7ba3c8] max-w-sm mx-auto">
            The satellite couldn't locate this page. It may have drifted out of orbit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex items-center justify-center gap-4"
        >
          <Link to="/">
            <Button variant="primary">
              <Home size={15} /> Return Home
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="secondary">Open Dashboard</Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
