import rules from '@content/unlock-rules'
import type { Progress } from '@models/progress.types'
import type { Track, UnitDefinition } from '@models/track.types'
export function percent(p: Progress, x: Track | UnitDefinition) {
  const ls = 'units' in x ? x.units.flatMap((u) => u.lessons) : x.lessons
  return Math.floor(
    (100 * ls.filter((l) => p.mastery[l.id] > 0).length) / (ls.length || 1),
  )
}
export function missing(
  p: Progress,
  ts: Track[],
  t: Track,
  u?: UnitDefinition,
) {
  if (p.settings.free || p.passes.includes(u?.id ?? t.id)) return []
  return [t.id, ...(u ? [u.id] : [])].flatMap((id) => {
    const rule = rules[id]
    if (!rule || p.passes.includes(id)) return []
    const needs = (rule.all ?? rule.any ?? []).map((c) => {
      const x = ts.find((x) =>
        'track' in c ? x.id === c.track : x.units.some((y) => y.id === c.unit),
      )!
      const obj = 'unit' in c ? x.units.find((y) => y.id === c.unit)! : x
      return {
        track: x,
        name: 'title' in obj ? obj.title : x.name,
        have: percent(p, obj),
        need: 'percent' in c ? c.percent : 100,
        or: !!rule.any,
        id: obj.id,
      }
    })
    return rule.any && needs.some((n) => n.have >= n.need)
      ? []
      : needs.filter((n) => n.have < n.need)
  })
}
export function grandReady(p: Progress, ts: Track[]) {
  const done = (t: Track) => percent(p, t) === 100
  const officialSides = [
    ...new Set(
      ts
        .filter((t) => t.side && t.group !== 'Cá nhân')
        .map((t) => t.side!),
    ),
  ]
  return (
    p.settings.free ||
    p.settings.early ||
    (ts.filter((t) => !t.side && t.id !== 'mindset').every(done) &&
      officialSides.every((s) =>
        ts.some((t) => t.side === s && t.group !== 'Cá nhân' && done(t)),
      ))
  )
}
