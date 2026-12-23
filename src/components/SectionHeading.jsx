import { useRef } from 'react';
import { useInView } from 'framer-motion';

// Comic heading that glitches once, Spider-Verse style, when it scrolls into view.
const SectionHeading = ({ children }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });

  return (
    <h2 ref={ref} data-text={children} className={`glitch-heading ${inView ? 'is-glitching' : ''}`}>
      {children}
    </h2>
  );
};

export default SectionHeading;
