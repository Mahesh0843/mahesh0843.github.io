// Geometry for every web drawn on the site: spokes plus rings that sag toward the centre.
const point = (cx, cy, r, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
const f = (n) => n.toFixed(1);

export function buildWeb({ cx, cy, r, spokes, rings, from = 0, to = Math.PI * 2 }) {
  const closed = to - from >= Math.PI * 2 - 0.001;
  const count = closed ? spokes : spokes - 1;
  const angles = Array.from({ length: spokes }, (_, i) => from + ((to - from) * i) / count);

  const spokePaths = angles.map((a) => {
    const [x, y] = point(cx, cy, r, a);
    return `M${f(cx)} ${f(cy)}L${f(x)} ${f(y)}`;
  });

  const ringPaths = Array.from({ length: rings }, (_, i) => {
    const radius = r * 0.92 * Math.pow((i + 1) / rings, 1.25);
    const stops = closed ? [...angles, to] : angles;
    return stops.reduce((d, a, j) => {
      const [x, y] = point(cx, cy, radius, a);
      if (j === 0) return `M${f(x)} ${f(y)}`;
      const [mx, my] = point(cx, cy, radius * 0.82, (stops[j - 1] + a) / 2);
      return `${d}Q${f(mx)} ${f(my)} ${f(x)} ${f(y)}`;
    }, '');
  });

  return { spokePaths, ringPaths };
}
