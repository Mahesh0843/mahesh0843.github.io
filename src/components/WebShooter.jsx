import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { buildWeb } from '../lib/web';

const LIFETIME = 1000;
const splat = buildWeb({ cx: 0, cy: 0, r: 46, spokes: 9, rings: 3 });

// Where the web leaves the mascot's raised leg, or the top corner when it is off screen.
const webOrigin = () => {
  const figure = document.querySelector('[data-mascot-figure]')?.getBoundingClientRect();
  if (figure && figure.bottom > 0) {
    return { ox: figure.left + figure.width * 0.13, oy: figure.top + figure.height * 0.17 };
  }
  return { ox: window.innerWidth - 24, oy: -20 };
};

const WebShooter = () => {
  const reduceMotion = useReducedMotion();
  const [shots, setShots] = useState([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timers = new Set();

    const onClick = (event) => {
      if (event.detail === 0) return; // keyboard activation has no pointer position
      if (event.target.closest('input, textarea, select, label, [data-mascot]')) return;

      const { clientX: x, clientY: y } = event;
      const { ox, oy } = webOrigin();
      const id = nextId.current++;
      const sag = Math.min(70, Math.hypot(x - ox, y - oy) * 0.12);
      const strand = `M${ox} ${oy}Q${(ox + x) / 2} ${(oy + y) / 2 + sag} ${x} ${y}`;

      setShots((current) => [...current.slice(-3), { id, x, y, strand, turn: (id * 47) % 360 }]);
      const timer = setTimeout(() => {
        timers.delete(timer);
        setShots((current) => current.filter((shot) => shot.id !== id));
      }, LIFETIME);
      timers.add(timer);
    };

    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      timers.forEach(clearTimeout);
    };
  }, [reduceMotion]);

  return (
    <svg className="web-shooter" aria-hidden="true">
      {shots.map(({ id, x, y, strand, turn }) => (
        <motion.g
          key={id}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.45 }}
        >
          <motion.path
            d={strand}
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          />
          <g transform={`translate(${x} ${y}) rotate(${turn})`}>
            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{ transformBox: 'view-box', transformOrigin: '0px 0px' }}
              transition={{ delay: 0.14, type: 'spring', stiffness: 500, damping: 16 }}
            >
              {[...splat.spokePaths, ...splat.ringPaths].map((d) => (
                <path key={d} d={d} strokeWidth="1.3" />
              ))}
            </motion.g>
          </g>
        </motion.g>
      ))}
    </svg>
  );
};

export default WebShooter;
