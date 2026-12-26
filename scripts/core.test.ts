import { guideKey, guideStory, welcomeStory } from '@content/guides/stories'
import { help, tourStops } from '@content/guides/help'
import { boardPractice } from '@engine/board-practice'
import test from 'node:test'
import assert from 'node:assert/strict'
import { defs, load, sources } from '@engine/catalog'
import { day, study, daily, streak, freeze, due } from '@engine/fsrs.engine'
import { fresh, migrate } from '@engine/storage.migrations'
import { pack, unpack, merge } from '@engine/backup.service'
import { imported } from '@engine/pgn-importer'
import { missing, grandReady, percent } from '@engine/unlock.engine'
import { feedback, branchStart, initial } from '@engine/opening-drill.engine'
import { generate, bank } from '@engine/exam.engine'
import { Chess } from 'chess.js'
const ts = await Promise.all(defs.map(load))
test('Mỗi học phần đều có đủ mục tiêu, ví dụ và cách luyện; hướng dẫn khai cuộc viết chung', () => {
  assert.equal(welcomeStory.length, 7)
  const keys = [...new Set([...ts.map(guideKey), 'basics', 'personal'])]
  for (const id of keys) {
    const scenes = guideStory(id)
    assert.deepEqual(
      scenes.map((s) => s.kicker),
      ['Mục tiêu', 'Ví dụ trên bàn', 'Cách luyện'],
    )
    assert.equal(typeof scenes[1].art, 'object')
  }
  // Mọi khai cuộc chính thức (trắng/đen) dùng chung bộ giới thiệu tổng quát 'openings'
  for (const t of ts.filter((x) => x.side)) assert.equal(guideKey(t), 'openings')
  // Hướng dẫn Tour/Help, Welcome slides và slide Khai cuộc không nhắc riêng Khai cuộc Ý
  const specificRe = /Khai cuộc Ý|khai cuộc Ý|Giuoco Pianissimo|Fried Liver/i
  for (const [k, tip] of Object.entries(help)) {
    assert(
      !specificRe.test(tip.title + ' ' + tip.meaning + ' ' + tip.action),
      'help.' + k + ' còn gắn riêng vào một khai cuộc cụ thể',
    )
  }
  for (const f of [...welcomeStory, ...guideStory('openings')]) {
    assert(
      !specificRe.test(f.title + ' ' + f.body),
      'Slide ' + f.title + ' còn gắn riêng vào Khai cuộc Ý',
    )
  }
  assert.equal(tourStops.length, new Set(tourStops.map((s) => s.topic)).size)
})
test('Tiến độ cũ, sao lưu và gộp giữ dấu đã xem giới thiệu', async () => {
  const p = fresh()
  Reflect.deleteProperty(p, 'seenGuides')
  Reflect.deleteProperty(p.settings, 'lowMotion')
  p.settings.introduced = true
  const old = migrate(p)
  assert.deepEqual(old.seenGuides, [])
  assert.equal(old.settings.lowMotion, false)
  assert.equal(old.settings.introduced, true)
  old.seenGuides = ['basics', 'italian-white']
  old.settings.lowMotion = true
  const other = fresh()
  other.seenGuides = ['basics', 'italian-black']
  for (const compact of [false, true]) {
    const copy = await unpack(await pack(old, compact))
    assert.deepEqual(copy.seenGuides, old.seenGuides)
    assert.equal(copy.settings.lowMotion, true)
    assert.deepEqual(merge(copy, other).seenGuides, [
      'basics',
      'italian-white',
      'italian-black',
    ])
  }
})
const t = (id: string) => ts.find((x) => x.id === id)!
test('Hai cánh độc lập, đúng số chương và nút', () => {
  const p = fresh(),
    w = t('italian-white'),
    b = t('italian-black')
  assert.deepEqual(
    [w.units.length, sources([w]).length, b.units.length, sources([b]).length],
    [9, 44, 6, 24],
  )
  for (const l of w.units[0].lessons) study(p, l.id, 3)
  assert(percent(p, w) > 0)
  assert.equal(percent(p, b), 0)
  assert(!missing(p, ts, w, w.units[1]).length)
  assert(missing(p, ts, b, b.units[1]).length)
})
test('Nước thay thế, bẫy khai cuộc và vào thẳng điểm rẽ nhánh', () => {
  const m = t('italian-white').units[1].lessons[1].lines![0].moves
  assert.equal(feedback(m[12], 'Bb3').kind, 'soft')
  assert.equal(feedback(m[12], 'a4').kind, 'good')
  assert.equal(feedback(m[4], 'Nxe5').line?.[0], 'Nxe5')

  // First intro lesson stays on move 1; deeper branch lessons jump past repeated setup moves
  const wIntro = t('italian-white').units[0].lessons[0].lines![0]
  assert.equal(branchStart(wIntro, []), 0)
  const wPianissimo = t('italian-white').units[1]
  const wTour = wPianissimo.lessons[2].lines![0]
  const wTourPeers = wPianissimo.lessons.slice(0, 3).flatMap((l) => l.lines ?? [])
  assert.equal(branchStart(wTour, wTourPeers), 18) // 10. Nbd2
  assert.equal(wTour.moves[18].san, 'Nbd2')

  // Every variation across both wings yields a valid in-bounds user move
  for (const track of [t('italian-white'), t('italian-black')]) {
    for (const u of track.units) {
      for (let li = 0; li < u.lessons.length; li++) {
        const peers = u.lessons.slice(0, li + 1).flatMap((l) => l.lines ?? [])
        for (const v of u.lessons[li].lines ?? []) {
          const s = branchStart(v, peers)
          assert(s >= initial(v) && s < v.moves.length)
          assert.equal(v.moves[s].actor, 'user')
        }
      }
    }
  }
})
test('Đọc RAV lồng nhau và chú thích', () => {
  const s = imported({
    id: 'x',
    side: 'black',
    title: 'Thử',
    pgn: '1.e4 e5 (1...c5 {Sicilia} 2.Nf3 (2.Nc3)) 2.Nf3',
  })
  assert.equal(sources([s]).length, 3)
  assert.equal(s.units[0].lessons[1].lines![0].moves[1].goal, 'Sicilia')
})
test('Nửa đêm dùng ngày của máy', () => {
  assert.equal(day(new Date(2026, 0, 1, 0, 5)), '2026-01-01')
  assert.equal(day(new Date(2026, 0, 1, 0, 5), -1), '2025-12-31')
  const p = fresh()
  study(p, 'lesson', 3, true)
  assert.equal(daily(p).reviews, 1)
  assert.equal(streak(p), 1)
  const before = +p.cards.lesson.card.due
  freeze(p)
  assert.deepEqual(due(p), [])
  freeze(p)
  assert(+p.cards.lesson.card.due >= before)
})
test('Kiểm tra mã, tệp, ngày FSRS và giới hạn 3.500', async () => {
  const p = fresh()
  study(p, 'sample', 3)
  for (const small of [true, false]) {
    const x = await pack(p, small),
      v = await unpack(x)
    assert(v.cards.sample.card.due instanceof Date)
    study(v, 'sample', 4, true)
    assert.equal(v.mastery.sample, 2)
    if (small) assert(x.length <= 3500)
    else await assert.rejects(unpack(x.replace('sample', 'edited')))
  }
  for (let k = 0; k < 250; k++) study(p, crypto.randomUUID(), 3)
  await assert.rejects(pack(p, true), /3.500/)
})
test('Gộp, chống trùng UUID, đổi ID khi nâng cấp', () => {
  const a = fresh()
  study(a, 'italian-w-u3-moller', 3)
  a.schemaVersion = 1
  const b = migrate(a)
  const id = 'italian-w-moller'
  assert.equal(b.mastery[id], 1)
  assert(b.cards[id])
  b.mistakes.push({ id: crypto.randomUUID(), day: day(), tag: 'Biếu quân' })
  const c = structuredClone(b)
  c.mastery[id] = 3
  b.cards[id].lastReviewAt += 100
  const d = merge(c, b)
  assert.equal(d.mistakes.length, 1)
  assert.equal(d.mastery[id], 3)
  assert.equal(d.cards[id].lastReviewAt, b.cards[id].lastReviewAt)
})
test('Điều kiện chéo, miễn thi, khám phá tự do và Đại đề', () => {
  const p = fresh()
  assert(!grandReady(p, ts))
  const pawn = t('pawn-structures')
  assert.equal(missing(p, ts, pawn).length, 2)
  for (const [id, n] of [
    ['mental-os', 3],
    ['opening-principles', 4],
  ] as const)
    for (const s of sources([t(id)]).slice(0, n)) p.mastery[s.lesson.id] = 1
  assert(!missing(p, ts, pawn).length)
  const u = t('calculation').units[1]
  p.passes = [u.id]
  assert(!missing(p, ts, t('calculation'), u).length)
  p.settings.free = true
  assert(grandReady(p, ts))
  p.settings.free = false
  for (const s of sources(ts)) p.mastery[s.lesson.id] = 1
  assert(grandReady(p, ts))
})
test('Đề có nguồn, đủ độ dài và thay máy khi chưa có mạng', () => {
  const p = fresh()
  for (const n of [8, 15, 25])
    for (const off of [true, false]) {
      p.settings.length = n
      const a = generate(p, ts, 'all', undefined, off)
      assert.equal(a.questions.length, n)
      assert.equal(
        a.questions.at(-1)!.item.type,
        off ? 'tactical-puzzle' : 'live-stockfish',
      )
      if (off)
        assert(!a.questions.some((x) => x.item.type === 'live-stockfish'))
    }
  const q = generate(p, ts, 'all', 'pawn-structures', true)
  assert.equal(q.questions.length, 8)
  for (const x of bank(sources(ts))) {
    const s = x.origin
    assert(
      t(s.trackId)
        .units.find((u) => u.id === s.unitId)!
        .lessons.some((l) => l.id === s.lessonId),
    )
    if (x.item.type === 'tactical-puzzle') {
      const c = new Chess(x.item.fen)
      for (const m of x.item.line) c.move(m)
    }
  }
})
test('Thực hành giữ đủ các dạng bài tập giàu tương tác và đúng thứ tự sư phạm', () => {
  const seen = new Set<string>()
  for (const s of sources(ts)) {
    const a = boardPractice(s.lesson)
    if (s.track.side) {
      assert.equal(a.length, 0)
      continue
    }
    assert(a.length > 0, s.lesson.id + ' thiếu bài thực hành')
    let sawNonQuiz = false
    let sawLive = false
    for (const x of a) {
      seen.add(x.type)
      if (x.type === 'board-quiz')
        assert(!sawNonQuiz, s.lesson.id + ' board-quiz nên đứng đầu')
      else sawNonQuiz = true
      if (x.type === 'live-stockfish') sawLive = true
      else assert(!sawLive, s.lesson.id + ' live-stockfish nên đứng cuối')
    }
  }
  for (const kind of [
    'board-quiz',
    'blunder-timer',
    'capture-math',
    'real-intuition',
    'compare-moves',
    'blind-calc',
    'board-spotter',
    'tactical-puzzle',
    'vision-gym',
    'live-stockfish',
    'guess-move',
    'priority-sort',
  ])
    assert(seen.has(kind), 'Thiếu dạng bài tập ' + kind)
  for (const q of bank(sources(ts.filter((t) => t.side))))
    assert.equal(q.item.type, 'tactical-puzzle')
})
test('Nâng cấp v2 và mang hồ sơ, giao diện, lịch ôn qua hai kiểu sao lưu', async () => {
  const p = fresh()
  const id = 'italian-w-first'
  study(p, id, 3)
  const old = JSON.parse(JSON.stringify(p))
  old.schemaVersion = 2
  old.settings = { board: 'wood', dark: true, limit: 40 }
  const a = migrate(old)
  assert.equal(a.schemaVersion, 3)
  assert.equal(a.settings.dark, true)
  assert.equal(a.settings.set, 'porcelain')
  assert.equal(a.settings.board, 'wood')
  assert.equal(a.mastery[id], 1)
  assert.equal(+a.cards[id].card.due, +p.cards[id].card.due)
  Object.assign(a.settings, {
    displayName: 'Hoàng',
    goal: 'openings',
    introduced: true,
    target: 5,
    exams: 2,
    coordinates: 'off',
    set: 'ink',
  })
  for (const compact of [true, false]) {
    const printed = await pack(a, compact)
    const b = await unpack(printed)
    assert.deepEqual(b.settings, a.settings)
    assert.equal(b.mastery[id], 1)
  }
})
test('Đề 15 câu bao gồm 11 dạng, 40% dành cho nhóm điểm yếu', () => {
  const p = fresh()
  p.mistakes.push({
    id: crypto.randomUUID(),
    day: day(),
    tag: 'Dính đòn chiến thuật',
  })
  const a = generate(p, ts, 'all', undefined, false)
  assert(a.questions[0].origin.side)
  assert.equal(
    a.questions.filter((q) => q.origin.trackId === 'tactics').length,
    6,
  )
  const kinds = new Set(
    a.questions.map(({ origin, item }) =>
      origin.side
        ? 'opening'
        : item.type === 'live-stockfish'
          ? item.type + item.plies
          : item.type,
    ),
  )
  assert.equal(kinds.size, 11)
  const gm = bank(sources([t('master-games')])).filter(
    (q) => q.item.type === 'tactical-puzzle',
  )
  assert.equal(gm.length, 45)
})
test('Các bước làm quen đồng bộ bằng mã ổn định', async () => {
  const p = fresh(),
    q = fresh()
  p.basics.push('basics-pawn')
  q.basics.push('basics-pawn', 'basics-rook')
  const r = merge(p, await unpack(await pack(q)))
  assert.deepEqual(r.basics, q.basics)
})
test('Không còn bài tập trùng lặp, lý thuyết đủ cấu trúc 2000+, khai cuộc Ý hết lời giải thích mẫu và 3 chặng cân bằng 4-3-2', () => {
  const seenPuzzles = new Map<string, string>()
  for (const s of sources(ts)) {
    if (s.track.side) {
      for (const v of s.lesson.lines ?? []) {
        for (const m of v.moves) {
          assert(
            !/^(Xét vai trò của ô|Bắt quân ở |Ăn ở )/.test(m.goal),
            s.lesson.id + ' còn mẫu chung: ' + m.goal,
          )
          assert.notEqual(
            m.goal,
            s.lesson.body,
            s.lesson.id + ' nước ' + m.san + ' bị lặp nguyên văn tóm tắt bài',
          )
        }
      }
      continue
    }
    assert(
      s.lesson.body.includes('Nguyên tắc:') &&
        s.lesson.body.includes('Mẹo nhớ:'),
      s.lesson.id + ' thiếu cấu trúc cẩm nang 2000+',
    )
    for (const a of s.lesson.activities) {
      if (
        ['tactical-puzzle', 'real-intuition', 'blunder-timer', 'compare-moves'].includes(
          a.type,
        )
      ) {
        const key =
          (a.fen ?? '') +
          '|' +
          a.type +
          '|' +
          ('line' in a ? (a.line ?? []).join(' ') : '')
        assert(
          !seenPuzzles.has(key),
          `Bài tập bị trùng giữa ${seenPuzzles.get(key)} và ${s.lesson.id}: ${key}`,
        )
        seenPuzzles.set(key, s.lesson.id)
      }
    }
  }
  const coreTracks = ts.filter((x) => !x.side)
  assert.deepEqual(
    ['Nền tảng', 'Chuyên sâu', 'Nâng cao'].map(
      (g) => coreTracks.filter((x) => x.group === g).length,
    ),
    [4, 3, 2],
  )
})
test('100% nước đi trong khai cuộc và PGN cá nhân đều có minh họa trực quan hợp lệ', () => {
  for (const s of sources(ts.filter((x) => x.side))) {
    for (const v of s.lesson.lines ?? []) {
      for (const m of v.moves) {
        assert(
          m.visuals && m.visuals.length > 0,
          s.lesson.id + ' thiếu visuals ở nước ' + m.san,
        )
        assert(
          m.visuals.some((x) => Boolean(x.label)),
          s.lesson.id + ' thiếu nhãn chú giải ở nước ' + m.san,
        )
      }
    }
  }
  const custom = imported({
    id: 'test-pgn',
    side: 'white',
    title: 'PGN thử',
    pgn: '1. d4 d5 2. c4 {Tấn công trung tâm d5}',
  })
  const moves = custom.units[0].lessons[0].lines![0].moves
  assert(moves.every((m) => (m.visuals?.length ?? 0) > 0))
  assert(moves[2].visuals!.some((x) => x.to === 'd5'))
})
