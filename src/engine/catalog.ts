import { tracks } from '@content/tracks/registry'
import { openings } from '@content/openings/registry'
import { position } from './chess-core'
import type { Track, Source } from '@models/track.types'
export const defs = [...tracks, ...openings]
export async function load(t: (typeof defs)[number]): Promise<Track> {
  const units = (await t.load()).default
  for (const u of units)
    for (const l of u.lessons)
      for (const a of l.activities) if (a.fen) a.fen = position(a.fen)
  return { ...t, units }
}
export const sources = (ts: Track[]): Source[] =>
  ts.flatMap((track) =>
    track.units.flatMap((unit) =>
      unit.lessons.map((lesson) => ({ track, unit, lesson })),
    ),
  )
export const reviewableIds = (ts: Track[]) =>
  new Set(sources(ts.filter((t) => !t.side)).map((s) => s.lesson.id))
export const origin = ({ track, unit, lesson }: Source) => ({
  trackId: track.id,
  unitId: unit.id,
  lessonId: lesson.id,
  conceptLabel: lesson.title,
  side: track.side,
})
