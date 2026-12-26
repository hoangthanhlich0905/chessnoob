import { Chess } from 'chess.js'
import { day } from './fsrs.engine'
import { sources, origin } from './catalog'

import { raid } from './opening-drill.engine'
import { formats, mistakes } from '@content/exams/exam-blueprints'
import type { Progress } from '@models/progress.types'
import type { Track, Source } from '@models/track.types'
import type { ExamAttempt, Question } from '@models/exam.types'
import type { ExerciseItem } from '@models/exercise.types'
import { missing } from './unlock.engine'
export function week(p: Progress) {
  const count: Record<string, number> = {}
  for (const x of p.mistakes)
    if (x.day >= day(new Date(), -6)) count[x.tag] = (count[x.tag] || 0) + 1
  return Object.entries(count).sort((a, b) => b[1] - a[1])
}
const snapshots = new WeakMap<ExerciseItem, ExerciseItem[]>()
function gameQuestions(item: ExerciseItem) {
  if (item.type !== 'guess-move') return [item]
  const cached = snapshots.get(item)
  if (cached) return cached
  const board = new Chess(item.fen),
    out: ExerciseItem[] = []
  for (const [i, m] of item.line.entries()) {
    if (item.decisions?.includes(i)) {
      out.push({
        type: 'tactical-puzzle',
        fen: board.fen(),
        line: [m],
        prompt:
          item.prompt +
          ' · Tái hiện nước thứ ' +
          (1 + Math.floor(i / 2)) +
          ' của ' +
          (board.turn() === 'w' ? 'Trắng' : 'Đen') +
          '.',
        explanation:
          'Biên bản ghi ' + m + '. Bài này chấm theo nước đã đi trong ván mẫu.',
      })
    }
    board.move(m)
  }
  snapshots.set(item, out)
  return out
}
export function bank(ss: Source[]): Question[] {
  return ss.flatMap<Question>((s) => {
    const o = origin(s)
    if (s.lesson.lines) {
      const exercises: Question[] = s.lesson.lines.map((v) => ({
        origin: o,
        item: {
          type: 'tactical-puzzle',
          ...raid(v),
          prompt: 'Tiếp tục biến đã học.',
          explanation: s.lesson.body,
        },
      }))

      return exercises
    }
    return s.lesson.activities
      .filter((a) => !['vision-gym', 'priority-sort'].includes(a.type))
      .flatMap(gameQuestions)
      .map((item) => ({ origin: o, item }))
  })
}
const random = <T>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)]
export function generate(
  p: Progress,
  ts: Track[],
  topic: string,
  bypass: string | undefined,
  offline: boolean,
): ExamAttempt {
  const active = ts.find((t) => t.id === topic),
    target = ts.find(
      (t) => t.id === bypass || t.units.some((u) => u.id === bypass),
    ),
    unit = target?.units.find((u) => u.id === bypass)
  const needs = target ? missing(p, ts, target, unit) : []
  let pool = bank(sources(active ? [active] : ts)).filter(
    (x) => !offline || x.item.type !== 'live-stockfish',
  )
  if (target) {
    const valid = pool.filter((x) =>
      needs.some((n) => n.id === x.origin.trackId || n.id === x.origin.unitId),
    )
    if (valid.length) pool = valid
    if (pool.length < 8)
      pool.push(
        ...bank(sources([...new Set(needs.map((n) => n.track))])).filter(
          (q) =>
            q.item.type !== 'live-stockfish' &&
            !pool.some((x) => x.item.prompt === q.item.prompt),
        ),
      )
  }
  if (!pool.length) throw Error('Thiếu câu hỏi.')
  const weakUnits = new Set(
    week(p)
      .slice(0, 2)
      .map(([tag]) => mistakes[tag]?.[1]),
  )
  const weak = week(p)
    .slice(0, 2)
    .map(([tag]) => mistakes[tag]?.[0])
  for (const x of p.attempts.filter(
    (x) => x.end && x.day <= day(new Date(), -3),
  ))
    x.answers.forEach((a, i) => {
      if (!a.ok) {
        weak.push(x.questions[i].origin.trackId)
        weakUnits.add(x.questions[i].origin.unitId)
      }
    })
  const questions: Question[] = [],
    n = target ? 8 : p.settings.length

  const opening = (x: Question) =>
    !!x.origin.side && 'line' in x.item && x.item.line?.length === 5
  const general = pool.filter(
    (q) => q.item.type !== 'live-stockfish' && (!q.origin.side || opening(q)),
  )
  const extra = general.filter((x) => weak.includes(x.origin.trackId))
  const adaptive =
    !target && !active ? Math.min(extra.length, Math.round(n * 0.4)) : 0
  const specific = extra.filter((x) => weakUnits.has(x.origin.unitId))
  function pick(group: Question[]) {
    const xs = group.length ? group : pool
    const uniq = xs.filter((q) => !questions.includes(q))
    const fresh = uniq.filter(
      (q) =>
        !questions.some(
          (x) => x.item.prompt === q.item.prompt && x.item.fen === q.item.fen,
        ),
    )
    const choices = fresh.length ? fresh : uniq.length ? uniq : xs
    const exact = choices.filter((x) => specific.includes(x))
    questions.push(random(exact.length ? exact : choices))
  }
  if (!active && !target) {
    const starts = pool.filter(opening)
    const learned = starts.filter((x) => p.mastery[x.origin.lessonId])
    pick(learned.length ? learned : starts)
    const fixed = n - 1 - adaptive
    const slots = formats.filter((f) => !offline || f !== 'live-stockfish')
    for (const f of slots) {
      const group = pool.filter(
        (x) =>
          !x.origin.side &&
          x.item.type === f &&
          (f !== 'board-spotter' ||
            (x.item.type === 'board-spotter' &&
              x.item.skeleton &&
              !!x.item.options)) &&
          (f !== 'board-quiz' ||
            x.origin.trackId === 'mindset' ||
            x.origin.trackId === 'mental-os') &&
          (f !== 'live-stockfish' || ('plies' in x.item && x.item.plies === 8)),
      )
      const focus = group.filter((q) => extra.includes(q))
      if (
        focus.length &&
        questions.filter((q) => extra.includes(q)).length < adaptive
      )
        pick(focus)
      else if (
        questions.filter((q) => !extra.includes(q)).length < fixed &&
        questions.length < n - 1
      ) {
        const rest = group.filter((q) => !extra.includes(q))
        pick(rest.length ? rest : group)
      }
      if (questions.length >= n - 1) break
    }
    while (
      questions.length < n - 1 &&
      questions.filter((q) => extra.includes(q)).length < adaptive
    )
      pick(extra)
  }
  while (questions.length < n - (!target && !active ? 1 : 0)) {
    const broad = general.filter((x) => !extra.includes(x))
    pick(target || active ? pool : broad.length ? broad : general)
  }
  if (questions.length < n)
    pick(
      pool.filter((x) =>
        offline
          ? !x.origin.side && x.item.type === 'tactical-puzzle'
          : x.item.type === 'live-stockfish' && x.item.plies === 12,
      ),
    )
  return {
    id: crypto.randomUUID(),
    topic,
    title: target
      ? 'Thi vượt cấp · ' + (unit?.title || target.name)
      : active?.name || 'Đại đề tổng hợp',
    day: day(),
    started: Date.now(),
    elapsed: 0,
    questions,
    answers: [],
    casual: !target && p.settings.casual,
    bypass,
  }
}
