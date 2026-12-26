import { gzipSync, gunzipSync, strFromU8, strToU8 } from 'fflate'
import { migrate } from './storage.migrations'
import { imported } from './pgn-importer'
import type { Progress } from '@models/progress.types'
async function sum(data: unknown) {
  const bytes = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(JSON.stringify(data)),
  )
  return Array.from(new Uint8Array(bytes), (n) =>
    n.toString(16).padStart(2, '0'),
  ).join('')
}
export async function pack(p: Progress, compact = false) {
  const data = {
    ...p,
    backup: Date.now(),
    attempts: compact ? p.attempts.filter((a) => !a.end) : p.attempts,
  }
  const raw = JSON.stringify({ ...data, checksum: await sum(data) })
  if (!compact) return raw
  const bytes = gzipSync(strToU8(raw))
  if (bytes.length > 2620)
    throw Error('Mã dài quá 3.500 ký tự. Hãy gửi tệp JSON để giữ trọn dữ liệu.')
  return 'CN2-' + btoa(String.fromCharCode(...bytes))
}
export async function unpack(input: string) {
  const s = input.trim()
  if (s.startsWith('CN2-') && s.length > 3500) throw Error('Mã quá dài.')
  const { checksum, ...data } = JSON.parse(
    s.startsWith('CN2-')
      ? strFromU8(
          gunzipSync(Uint8Array.from(atob(s.slice(4)), (c) => c.charCodeAt(0))),
        )
      : s,
  )
  if (!data.cards || !data.mastery || checksum !== (await sum(data)))
    throw Error('Tệp thiếu dữ liệu hoặc mã kiểm tra không khớp.')
  const p = migrate(data as Progress)
  p.packs.forEach(imported)
  return p
}
const union = <T extends { id: string }>(a: T[], b: T[]) =>
  Array.from(new Map([...a, ...b].map((x) => [x.id, x])).values())
export function merge(a: Progress, b: Progress) {
  const p = structuredClone(a)
  for (const [id, v] of Object.entries(b.mastery))
    p.mastery[id] = Math.max(p.mastery[id] || 0, v)
  for (const [id, v] of Object.entries(b.cards))
    if (!p.cards[id] || p.cards[id].lastReviewAt < v.lastReviewAt)
      p.cards[id] = v
  for (const [k, d] of Object.entries(b.days)) {
    const old = p.days[k]
    p.days[k] = old
      ? {
          xp: Math.max(old.xp, d.xp),
          lessons: Math.max(old.lessons, d.lessons),
          reviews: Math.max(old.reviews, d.reviews),
        }
      : d
  }
  p.seenGuides = [...new Set([...a.seenGuides, ...b.seenGuides])]
  p.basics = [...new Set([...a.basics, ...b.basics])]
  p.passes = [...new Set([...p.passes, ...b.passes])]
  p.packs = union(a.packs, b.packs)
  p.mistakes = union(a.mistakes, b.mistakes)
  p.attempts = union(a.attempts, b.attempts).map(
    (x) =>
      a.attempts.find(
        (y) => x.id === y.id && y.answers.length > x.answers.length,
      ) ?? x,
  )
  p.backup = Math.max(a.backup, b.backup)
  return p
}
