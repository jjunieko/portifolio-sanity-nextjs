// Perspective projection of a trefoil with a tubular surface.
const point = (t) => [
  Math.sin(t) + 2 * Math.sin(2 * t),
  Math.cos(t) - 2 * Math.cos(2 * t),
  -1.15 * Math.sin(3 * t),
]
const normalize = (v) => v.map((n) => n / Math.hypot(...v))
const cross = ([a, b, c], [x, y, z]) => [
  b * z - c * y,
  c * x - a * z,
  a * y - b * x,
]

function section(t) {
  const center = point(t)
  const tangent = normalize(point(t + 0.001).map((n, i) => n - center[i]))
  const u = normalize(cross(tangent, [0, 0, 1]))
  const v = cross(tangent, u)
  const coords = Array.from({ length: 36 }, (_, i) => {
    const a = (i * Math.PI) / 18
    const [x, y, z] = center.map(
      (n, j) => n + 0.67 * (Math.sin(a) * u[j] + Math.cos(a) * v[j]),
    )
    const scale = 66 / (1 - z * 0.065)
    return [(x * scale).toFixed(1), (y * scale).toFixed(1)].join(',')
  })
  return {
    coords: coords.join(' '),
    depth: center[2],
    hue: 183 + 24 * (1 + Math.sin(t * 2 + 0.3)),
  }
}

const rings = Array.from({ length: 360 }, (_, i) =>
  section((i * Math.PI) / 180),
).sort((a, b) => a.depth - b.depth)

const lines = rings.map(
  ({ coords, depth, hue }) =>
    `<polygon points="${coords}" stroke="hsl(${Math.round(hue)},100%,${Math.round(57 + depth * 12)}%)" opacity="${(0.61 + depth * 0.25).toFixed(2)}"/>`,
)
require('node:fs').writeFileSync(
  'public/knot.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-270 -285 540 540">
  <g transform="rotate(21)" fill="none" stroke-width="1.15">
  ${lines.join('\n')}
  </g>
</svg>`,
)
