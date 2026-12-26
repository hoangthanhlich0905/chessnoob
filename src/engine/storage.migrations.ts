import { boards, sets, aims, goals, accents } from '@content/preferences'
import type { Progress, FS } from '@models/progress.types'
import { ID_REDIRECT_MAP as redirects } from '@content/id-migrations'
export function fresh(): Progress {
  return {
    schemaVersion: 3,
    mastery: {},
    seenGuides: [],
    basics: [],
    cards: {},
    settings: {
      limit: 25,
      exams: 1,
      length: 15,
      free: false,
      early: false,
      sound: true,
      casual: false,
      depth: 0,
      freeze: 0,
      dark: false,
      board: 'slate',
      set: 'porcelain',
      accent: 'indigo',
      coordinates: 'small',
      lowMotion: false,
      skipBasics: false,
      displayName: '',
      goal: 'begin',
      target: 3,
      introduced: false,
      tour: -1,
      shadows: true,
      showMoves: true,
    },
    attempts: [],
    packs: [],
    mistakes: [],
    days: {},
    passes: [],
    combo: 0,
    backup: 0,
    created: Date.now(),
  }
}
export function migrate(data: Progress) {
  if (![1, 2, 3].includes(data.schemaVersion))
    throw Error('Phiên bản sao lưu không tương thích.')
  const p = {
    ...fresh(),
    ...structuredClone(data),
    settings: { ...fresh().settings, ...data.settings },
    schemaVersion: 3,
  }
  p.seenGuides = Array.isArray(p.seenGuides)
    ? [...new Set(p.seenGuides.filter((id) => typeof id === 'string'))]
    : []
  const s = p.settings,
    defaults = fresh().settings
  if (typeof s.lowMotion !== 'boolean') s.lowMotion = false
  if (!boards.some((b) => b[0] === s.board)) s.board = defaults.board
  if (!sets.some((x) => x[0] === s.set)) s.set = defaults.set
  if (!accents.some((x) => x[0] === s.accent)) s.accent = defaults.accent
  if (!aims.some((x) => x.key === s.goal)) s.goal = defaults.goal
  if (!goals.includes(s.target)) s.target = defaults.target
  if (!['small', 'regular', 'off'].includes(s.coordinates))
    s.coordinates = defaults.coordinates
  if (!Number.isInteger(s.tour) || s.tour < -1) s.tour = -1
  s.displayName =
    typeof s.displayName === 'string' ? s.displayName.slice(0, 28) : ''
  const mastery: Record<string, number> = {},
    cards: Record<string, FS> = {}
  for (const [k, v] of Object.entries(p.mastery))
    for (const id of redirects[k] ?? [k])
      mastery[id] = Math.max(mastery[id] || 0, v)
  for (const [k, v] of Object.entries(p.cards))
    for (const id of redirects[k] ?? [k]) {
      const c = structuredClone(v)
      c.card.due = new Date(c.card.due)
      if (c.card.last_review) c.card.last_review = new Date(c.card.last_review)
      if (!Number.isFinite(+c.card.due)) throw Error('Lịch ôn bị lỗi.')
      if (!cards[id] || cards[id].lastReviewAt < c.lastReviewAt) cards[id] = c
    }
  for (const a of p.attempts)
    for (const q of a.questions) {
      const o = q.origin
      o.lessonId = redirects[o.lessonId]?.[0] ?? o.lessonId
    }
  if (p.last) p.last = redirects[p.last]?.[0] ?? p.last
  return { ...p, mastery, cards }
}
