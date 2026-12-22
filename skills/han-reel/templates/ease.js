// Cubic bezier as a GSAP ease: the same four handles as After Effects' speed graph or CSS cubic-bezier().
//   tl.to(el, { x: 900, duration: 0.6, ease: bez(0.62, 0, 0.12, 1) }, 1.2);
window.bez = (x1, y1, x2, y2) => (u) => {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const f = (t, a, b) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  let lo = 0, hi = 1, t = u;
  for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; f(t, x1, x2) < u ? (lo = t) : (hi = t); }
  return f(t, y1, y2);
};
