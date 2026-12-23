import { useEffect, useRef } from 'react';

const LEGS = [
  { d: 'M46 62Q22 46 16 22', foot: [16, 22] },
  { d: 'M42 68Q16 54 5 68', foot: [5, 68] },
  { d: 'M42 78Q18 74 9 98', foot: [9, 98] },
  { d: 'M48 92Q34 100 32 120', foot: [32, 120] },
];

const Legs = () =>
  LEGS.map(({ d, foot }, i) => (
    <g key={d} className="mascot-leg" style={{ animationDelay: `${i * -0.7}s` }}>
      <path d={d} fill="none" stroke="#e4572e" strokeWidth="5" strokeLinecap="round" />
      <circle cx={foot[0]} cy={foot[1]} r="4.2" fill="#ffe8c9" />
    </g>
  ));

const Eye = ({ cx }) => (
  <g className="mascot-eye">
    <circle cx={cx} cy="84" r="11.5" fill="#fffaf0" stroke="#2b2024" strokeWidth="3" />
    <g className="mascot-pupil">
      <circle cx={cx} cy="84" r="5.4" fill="#2b2024" />
      <circle cx={cx + 1.8} cy="82" r="1.7" fill="#fff" />
    </g>
  </g>
);

// Bitsy, the site's own mascot: a small coding spider with round glasses and curly
// braces on its back. Its eyes follow the pointer.
const Mascot = ({ height, still = false }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (still) return undefined;
    const look = (event) => {
      const svg = ref.current;
      if (!svg || event.pointerType === 'touch') return;
      const box = svg.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height * 0.65);
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, distance / 120) * 4;
      svg.style.setProperty('--look-x', `${(dx / distance) * reach}px`);
      svg.style.setProperty('--look-y', `${(dy / distance) * reach}px`);
    };
    window.addEventListener('pointermove', look, { passive: true });
    return () => window.removeEventListener('pointermove', look);
  }, [still]);

  return (
    <svg ref={ref} viewBox="0 0 120 126" height={height} data-mascot-figure aria-hidden="true">
      <path d="M60 0V24" stroke="#fff" strokeOpacity="0.65" strokeWidth="2.2" />
      <Legs />
      <g transform="translate(120 0) scale(-1 1)">
        <Legs />
      </g>
      <circle cx="60" cy="42" r="21" fill="#b83a1b" />
      <path
        d="M55 33q-4 0-4 4v2q0 3-3 3q3 0 3 3v2q0 4 4 4M65 33q4 0 4 4v2q0 3 3 3q-3 0-3 3v2q0 4-4 4"
        fill="none"
        stroke="#ffc857"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <ellipse cx="60" cy="83" rx="30" ry="25" fill="#f26b43" />
      <circle cx="53" cy="66" r="2.3" fill="#2b2024" />
      <circle cx="67" cy="66" r="2.3" fill="#2b2024" />
      <Eye cx={47} />
      <Eye cx={73} />
      <path d="M58.5 83q1.5-2 3 0" fill="none" stroke="#2b2024" strokeWidth="2.6" />
      <path d="M54 99q6 5 12 0" fill="none" stroke="#2b2024" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
};

export default Mascot;
