import { axes, mistakes } from '@content/exams/exam-blueprints'
import { useP, useTs } from '@shared/ui'
import type { ExamAttempt } from '@models/exam.types'
import { sources } from '@engine/catalog'
import { week } from '@engine/exam.engine'
export function Radar({ exam }: { exam?: ExamAttempt }) {
  const ts = useTs(),
    p = useP()
  const point = (i: number, r: number) => [
    180 + Math.sin((i * Math.PI) / 4) * r,
    137 - Math.cos((i * Math.PI) / 4) * r,
  ]
  const rings = (r: number) =>
    axes.map((_, i) => point(i, r).join(',')).join(' ')
  const values = axes.map((_, i) => {
    const tt = ts.filter((t) => t.axis === i),
      ss = sources(tt)
    const tests = (exam ? [exam] : p.attempts).flatMap((a) =>
      a.answers.filter((_, j) =>
        tt.some((t) => t.id === a.questions[j].origin.trackId),
      ),
    )
    const hits = tests.filter((a) => a.ok).length
    if (exam) return tests.length ? hits / tests.length : 0
    const learn = ss.reduce((v, s) => v + (p.mastery[s.lesson.id] || 0) / 3, 0)
    const losses = week(p)
      .filter(([k]) => tt.some((t) => t.id === mistakes[k]?.[0]))
      .reduce((v, x) => v + x[1], 0)
    return (learn + hits) / (ss.length + tests.length + losses || 1)
  })
  return (
    <svg
      viewBox="0 0 360 275"
      className="radar"
      data-guide={exam ? undefined : 'radar'}
      aria-label="Tám kỹ năng"
    >
      {[24, 48, 72, 96].map((r) => (
        <polygon key={r} points={rings(r)} fill="none" stroke="var(--border)" />
      ))}
      {axes.map((v, i) => (
        <g key={v}>
          <line
            x1="180"
            y1="137"
            x2={point(i, 96)[0]}
            y2={point(i, 96)[1]}
            stroke="var(--border)"
          />
          <text
            x={point(i, 127)[0]}
            y={point(i, 119)[1]}
            fontSize="13"
            textAnchor="middle"
            fill="currentColor"
          >
            {v}
          </text>
        </g>
      ))}
      <polygon
        points={values.map((v, i) => point(i, v * 96).join(',')).join(' ')}
        fill="#39986255"
        stroke="var(--primary)"
        strokeWidth="3"
      />
    </svg>
  )
}
