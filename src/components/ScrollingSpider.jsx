import { useEffect, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import spiderMan from '../assets/spider.png';

const WIDE = '(min-width: 1280px)';
const START = 84; // clears the navbar
const BOTTOM_GAP = 28;
const FIGURE = { wide: 128, small: 92 };

// Spider-Man hangs from a thread and lowers himself as you scroll. On wide screens he
// lives in the page gutter; on smaller ones he only drops in while the page is moving,
// so he never sits on top of the text.
const ScrollingSpider = () => {
  const reduceMotion = useReducedMotion();
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  const [viewport, setViewport] = useState(() => window.innerHeight);
  const height = wide ? FIGURE.wide : FIGURE.small;

  useEffect(() => {
    const query = window.matchMedia(WIDE);
    const onChange = () => setWide(query.matches);
    const onResize = () => setViewport(window.innerHeight);
    query.addEventListener('change', onChange);
    window.addEventListener('resize', onResize);
    return () => {
      query.removeEventListener('change', onChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const { scrollY, scrollYProgress } = useScroll();
  const drop = useTransform(
    scrollYProgress,
    (p) => START + Math.min(1, Math.max(0, p || 0)) * (viewport - height - START - BOTTOM_GAP)
  );
  const smoothDrop = useSpring(drop, { stiffness: 70, damping: 13 });

  const lift = useMotionValue(-(viewport + 200));
  const y = useTransform([smoothDrop, lift], ([a, b]) => a + b);

  const velocity = useVelocity(scrollY);
  const lean = useTransform(velocity, [-2500, 0, 2500], [3.5, 0, -3.5]);
  const rotate = useSpring(lean, { stiffness: 45, damping: 7 });

  const [moving, setMoving] = useState(true);
  const [ticks, setTicks] = useState(0);
  useMotionValueEvent(scrollY, 'change', () => {
    if (wide) return;
    setMoving(true);
    setTicks((n) => n + 1);
  });
  useEffect(() => {
    if (wide) return undefined;
    const timer = setTimeout(() => setMoving(false), 1100);
    return () => clearTimeout(timer);
  }, [wide, ticks]);

  const visible = wide || moving;
  useEffect(() => {
    const controls = animate(
      lift,
      visible ? 0 : -(viewport + 200),
      visible
        ? { type: 'spring', stiffness: 60, damping: 11 }
        : { duration: 0.5, ease: [0.6, 0, 0.9, 0.4] }
    );
    return () => controls.stop();
  }, [lift, visible, viewport]);

  if (reduceMotion && !wide) return null;

  const figure = (
    <>
      <span className="spidey-thread" aria-hidden="true" />
      <img src={spiderMan} alt="" data-spidey-figure draggable="false" style={{ height }} />
    </>
  );

  return (
    <motion.div className="spidey" style={reduceMotion ? undefined : { rotate }}>
      <motion.div style={{ y: reduceMotion ? START : y }}>
        {wide ? (
          <button
            type="button"
            data-spidey
            className="spidey-figure spidey-button-top"
            aria-label="Back to top"
            title="Back to top"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            {figure}
          </button>
        ) : (
          <div className="spidey-figure" aria-hidden="true">
            {figure}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default ScrollingSpider;
