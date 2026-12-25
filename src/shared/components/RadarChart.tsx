import type { RadarPoint } from '@models/progress.types';

interface RadarChartProps {
  points: RadarPoint[];
  size?: number;
}

export function RadarChart({ points, size = 276 }: RadarChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.31;
  const levels = [25, 50, 75, 100];
  const count = points.length;

  const angleFor = (index: number) => (Math.PI * 2 * index) / count - Math.PI / 2;

  const coordsFor = (index: number, pct: number) => {
    const a = angleFor(index);
    const r = (pct / 100) * radius;
    return {
      x: cx + Math.cos(a) * r,
      y: cy + Math.sin(a) * r,
    };
  };

  const polygonPoints = points
    .map((p, i) => {
      const displayScore = Math.max(8, p.score);
      const { x, y } = coordsFor(i, displayScore);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      width="100%"
      viewBox={`0 0 ${size} ${size}`}
      style={{ maxWidth: `${size}px`, display: 'block', margin: '0 auto', overflow: 'visible' }}
      role="img"
      aria-label="Biểu đồ Radar 8 kỹ năng cờ vua"
    >
      {/* Concentric rings */}
      {levels.map((lvl) => {
        const ring = points
          .map((_, i) => {
            const { x, y } = coordsFor(i, lvl);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(' ');
        return (
          <polygon
            key={lvl}
            points={ring}
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
        );
      })}

      {/* Radial axes */}
      {points.map((p, i) => {
        const end = coordsFor(i, 100);
        return (
          <line
            key={p.axis}
            x1={cx}
            y1={cy}
            x2={end.x}
            y2={end.y}
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
        );
      })}

      {/* Data polygon */}
      <polygon
        points={polygonPoints}
        fill="var(--accent-primary)"
        fillOpacity="0.18"
        stroke="var(--accent-primary)"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Vertex dots & labels */}
      {points.map((p, i) => {
        const dot = coordsFor(i, Math.max(8, p.score));
        const lbl = coordsFor(i, 128);
        const textAnchor =
          Math.abs(lbl.x - cx) < 10 ? 'middle' : lbl.x > cx ? 'start' : 'end';
        return (
          <g key={p.axis}>
            <circle cx={dot.x} cy={dot.y} r="3.5" fill="var(--accent-primary)" />
            <text
              x={lbl.x}
              y={lbl.y}
              textAnchor={textAnchor}
              dominantBaseline="middle"
              fill="var(--text-secondary)"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
