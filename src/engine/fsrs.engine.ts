import { fsrs, createEmptyCard, type Grade } from 'ts-fsrs'
import type { Progress } from '@models/progress.types'
const scheduler = fsrs({ enable_fuzz: false })
const pad = (n: number) => ('0' + n).slice(-2)
export function day(date = new Date(), shift = 0) {
  const d = new Date(date)
  d.setDate(d.getDate() + shift)
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}
export function streak(p: Progress) {
  let i = p.days[day()] ? 0 : 1,
    n = 0
  while (p.days[day(new Date(), -i)]) {
    i++
    n++
  }
  return n
}
export function daily(p: Progress) {
  return p.days[day()] ?? { xp: 0, lessons: 0, reviews: 0 }
}
export function award(p: Progress, good = true, review = false) {
  const d = daily(p)
  p.combo = good ? p.combo + 1 : 0
  d.xp += good ? 10 * (p.combo >= 6 ? 3 : p.combo >= 3 ? 2 : 1) : 0
  if (review) d.reviews++
  else if (good) d.lessons++
  p.days[day()] = d
}
export function enqueue(p: Progress, id: string) {
  const c = p.cards[id] ?? {
    card: createEmptyCard(),
    lastReviewAt: 0,
    misses: 0,
  }
  c.card.due = new Date()
  p.cards[id] = c
}
export function study(
  p: Progress,
  id: string,
  grade: Grade,
  review = false,
  schedule = true,
) {
  if (schedule) {
    const now = new Date(),
      old = p.cards[id]
    const card = scheduler.next(
      old?.card ?? createEmptyCard(now),
      now,
      grade,
    ).card
    p.cards[id] = {
      card,
      lastReviewAt: +now,
      misses: (old?.misses ?? 0) + (grade === 1 ? 1 : 0),
    }
  } else {
    delete p.cards[id]
  }
  if (grade > 1) p.mastery[id] = Math.min(3, (p.mastery[id] || 0) + 1)
  p.last = id
  award(p, grade > 1, review)
}
export function freeze(p: Progress) {
  const then = p.settings.freeze
  if (then)
    for (const x of Object.values(p.cards)) {
      const diff = Date.now() - Math.max(then, x.lastReviewAt)
      x.card.due = new Date(+x.card.due + diff)
      if (x.card.last_review)
        x.card.last_review = new Date(+x.card.last_review + diff)
    }
  p.settings.freeze = then ? 0 : Date.now()
}
export const due = (p: Progress, eligible?: Set<string>) =>
  p.settings.freeze
    ? []
    : Object.keys(p.cards)
        .filter(
          (k) =>
            (!eligible || eligible.has(k)) && +p.cards[k].card.due <= Date.now(),
        )
        .sort((a, b) => +p.cards[a].card.due - +p.cards[b].card.due)
