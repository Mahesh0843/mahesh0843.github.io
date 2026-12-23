const LINES = [-64, -40, -16, 16, 40, 64];

// Tingle lines around the portrait. They play once on load and again on hover.
const SpiderSense = () => (
  <svg viewBox="-100 -100 200 200" className="spider-sense" aria-hidden="true">
    {LINES.map((angle, i) => (
      <g key={angle} transform={`rotate(${angle})`}>
        <path
          d="M0 -77q5 -3 0 -6t0 -6t0 -6"
          pathLength="1"
          style={{ '--stagger': `${Math.abs(i - 2.5) * 60}ms` }}
        />
      </g>
    ))}
  </svg>
);

export default SpiderSense;
