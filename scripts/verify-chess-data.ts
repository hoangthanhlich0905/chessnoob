import { basics } from '@content/basics'
import { boardPractice } from '@engine/board-practice'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { Chess, validateFen } from 'chess.js'
import { defs, load, sources, origin } from '@engine/catalog'
import { guideKey, guideStory, welcomeStory } from '@content/guides/stories'
import { turn, words } from '@engine/chess-core'
import rules from '@content/unlock-rules'
import { bank } from '@engine/exam.engine'
import { examples } from '@content/openings/examples'
import { ID_REDIRECT_MAP } from '@content/id-migrations'
const ids = new Set<string>(),
  units = new Set<string>(),
  tracks = new Set<string>()
let moves = 0,
  variants = 0,
  alternatives = 0,
  traps = 0,
  exercises = 0,
  errors = 0,
  context = ''
function unique(id: string) {
  assert(
    /^[a-z][\w-]+$/i.test(id) && !ids.has(id),
    'ID không hợp lệ hoặc trùng ' + id,
  )
  ids.add(id)
}
function check(fen: string, san: string) {
  const c = new Chess(fen)
  assert.equal(c.move(san, { strict: true }).san, san, context)
  moves++
  return c.fen()
}
for (const b of basics) {
  context = b.id
  unique(b.id)
  assert(validateFen(b.fen).ok)
  check(b.fen, b.san)
  exercises++
}
const ts = await Promise.all(defs.map(load))
const introductions = [
  ...new Set([...ts.map(guideKey), 'basics', 'personal']),
].flatMap((id) => {
  const frames = guideStory(id)
  assert.equal(frames.length, 3, 'Thiếu giới thiệu ' + id)
  return frames
})
for (const { title, art } of [...welcomeStory, ...introductions]) {
  if (typeof art === 'string') continue
  context = 'Giới thiệu · ' + title
  let fen = new Chess(
    art.position.includes('/') ? art.position : undefined,
  ).fen()
  if (!art.position.includes('/'))
    for (const san of words(art.position)) fen = check(fen, san)
  for (const san of art.moves) fen = check(fen, san)
  if (art.changeSide)
    assert(
      art.changeSide.after > 0 && art.changeSide.after < art.moves.length,
      context,
    )
  for (const target of [
    ...(art.targets ?? []),
    ...(art.changeSide?.targets ?? []),
  ])
    assert(/^[a-h][1-8]$/.test(target), context)
}
for (const t of ts) {
  assert(t.load.toString().includes('import('), t.id)
  unique(t.id)
  if (t.preview) {
    let f = new Chess().fen()
    for (const san of t.preview.split(' ')) f = check(f, san)
  }
  tracks.add(t.id)
  for (const u of t.units) {
    unique(u.id)
    units.add(u.id)
    assert(u.lessons.length)
  }
}
for (const s of sources(ts)) {
  const { lesson: l, unit: u, track: t } = s
  context = t.id + '/' + u.id + '/' + l.id
  try {
    unique(l.id)
    const o = origin(s)
    assert(
      ts
        .find((t) => t.id === o.trackId)
        ?.units.find((x) => x.id === o.unitId)
        ?.lessons.some((v) => v.id === o.lessonId),
    )
    for (const v of l.lines ?? []) {
      unique(v.id)
      variants++
      let fen = new Chess(v.startFen).fen()
      for (const m of v.moves) {
        assert.equal(m.actor, turn(fen) === v.side ? 'user' : 'opponent')
        assert(
          m.visuals && m.visuals.length > 0,
          context + ' thiếu trực quan hóa cho nước ' + m.san,
        )
        for (const vis of m.visuals) {
          assert(
            ['threat', 'control', 'plan'].includes(vis.kind),
            context + ' visual kind sai: ' + vis.kind,
          )
          assert(/^[a-h][1-8]$/.test(vis.to), context + ' visual.to sai: ' + vis.to)
          if (vis.from) {
            assert(
              /^[a-h][1-8]$/.test(vis.from) && vis.from !== vis.to,
              context + ' visual.from sai: ' + vis.from,
            )
          }
        }
        for (const a of m.acceptableAlternatives ?? []) {
          check(fen, a.san)
          alternatives++
        }
        for (const b of m.commonMistakes ?? []) {
          let f = check(fen, b.wrongSan)
          for (const san of b.refutationLine) f = check(f, san)
          traps++
        }
        fen = check(fen, m.san)
      }
    }
    const practice = boardPractice(l)
    if (!l.lines) assert(practice.length, context + ' thiếu bài thực hành')
    for (const a of practice) {
      if (a.type === 'tactical-puzzle') {
        let f = a.fen!
        for (const m of a.line) f = check(f, m)
      }
    }
    for (const a of [...l.activities, ...(examples[l.id] ?? [])]) {
      exercises++
      const fen = a.fen ?? new Chess().fen()
      assert(validateFen(fen).ok)
      const board = new Chess(fen),
        king = board
          .board()
          .flat()
          .find((x) => x?.type === 'k' && x.color !== board.turn())!
      assert(
        !board.isAttacked(king.square, board.turn()),
        'Vua bên vừa đi còn bị chiếu ' + fen,
      )
      if ('targets' in a)
        for (const sq of a.targets) assert(/^[a-h][1-8]$/.test(sq))
      if (a.type === 'board-spotter' && a.options)
        assert(
          a.prompt.includes('. '),
          context + ' board-spotter có options cần 2 câu ngăn bởi ". "',
        )
      if ('options' in a && a.options) assert(a.options[a.correct!])
      if ('arrows' in a) {
        for (const m of a.arrows ?? []) {
          check(fen, m)
          if (a.type === 'compare-moves')
            assert(
              a.options.includes(m),
              context + ' compare-moves thiếu phương án ' + m,
            )
        }
      }
      let f =
        'candidateSan' in a && a.candidateSan ? check(fen, a.candidateSan) : fen
      if ('line' in a) for (const m of a.line ?? []) f = check(f, m)
      if ('decisions' in a) for (const n of a.decisions ?? []) assert(a.line[n])
    }
  } catch (e) {
    console.error(context, String(e))
    errors++
  }
}
for (const q of bank(sources(ts))) {
  const o = q.origin
  assert(
    ts
      .find((x) => x.id === o.trackId)
      ?.units.find((x) => x.id === o.unitId)
      ?.lessons.some((x) => x.id === o.lessonId),
  )
  if (q.item.type === 'tactical-puzzle') {
    let fen = q.item.fen!
    for (const m of q.item.line) fen = check(fen, m)
  }
}
for (const id of Object.keys(examples)) assert(ids.has(id))
for (const replacements of Object.values(ID_REDIRECT_MAP))
  for (const id of replacements) assert(ids.has(id), id)
function visit(id: string, path: string[] = []) {
  assert(!path.includes(id), 'Chu trình ' + id)
  assert(units.has(id) || tracks.has(id), id)
  for (const c of rules[id]?.all ?? rules[id]?.any ?? []) {
    if ('unit' in c) {
      assert(units.has(c.unit), c.unit)
      visit(c.unit, [...path, id])
    } else {
      assert(tracks.has(c.track) && c.percent > 0 && c.percent <= 100, c.track)
      visit(c.track, [...path, id])
    }
  }
}
Object.keys(rules).forEach((k) => visit(k))
for (const t of ts)
  console.log(t.name, t.units.length, 'chương', sources([t]).length, 'bài')
console.log({ variants, moves, alternatives, traps, exercises, errors })
if (errors) process.exitCode = 1
else
  writeFileSync(
    'src/content/catalog.generated.json',
    JSON.stringify(
      Object.fromEntries(
        ts.map((t) => [
          t.id,
          t.units.map(({ id, title, lessons }) => ({
            id,
            title,
            lessons: lessons.map((l) => ({
              id: l.id,
              title: l.title,
              body: '',
              activities: [],
            })),
          })),
        ]),
      ),
    ),
  )
