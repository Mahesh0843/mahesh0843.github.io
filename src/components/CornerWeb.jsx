import { motion } from 'framer-motion';
import { buildWeb } from '../lib/web';

const web = buildWeb({ cx: 0, cy: 0, r: 400, spokes: 7, rings: 6, from: 0, to: Math.PI / 2 });

// A web spun out of the top-left corner when the page loads: spokes first, then rings.
const CornerWeb = ({ className = '' }) => (
  <svg viewBox="0 0 400 400" className={`corner-web ${className}`} aria-hidden="true">
    {web.spokePaths.map((d, i) => (
      <motion.path
        key={d}
        d={d}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.2 + i * 0.05, ease: 'easeOut' }}
      />
    ))}
    {web.ringPaths.map((d, i) => (
      <motion.path
        key={d}
        d={d}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, delay: 0.7 + i * 0.12, ease: 'easeInOut' }}
      />
    ))}
  </svg>
);

export default CornerWeb;
