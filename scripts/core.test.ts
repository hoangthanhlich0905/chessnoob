import { guideKey, guideStory, welcomeStory } from '@content/guides/stories'
import { help, tourStops } from '@content/guides/help'
import { boardPractice } from '@engine/board-practice'
import test from 'node:test'
import assert from 'node:assert/strict'
import { defs, load, sources, reviewableIds } from '@engine/catalog'
import { day, study, daily, streak, freeze, due, enqueue } from '@engine/fsrs.engine'
import { fresh, migrate } from '@engine/storage.migrations'
import { pack, unpack, merge } from '@engine/backup.service'
import { imported } from '@engine/pgn-importer'
import { missing, grandReady, percent } from '@engine/unlock.engine'
import {
  feedback,
  branchStart,
  initial,
  describeBranch,
  variantTag,
} from '@engine/opening-drill.engine'
import { generate, bank } from '@engine/exam.engine'
import {
  applyRatingsToProgress,
  getEloSummary,
  parseChesscomGames,
  parseLichessNdjson,
} from '@engine/platforms.service'
import {
  buildPlanFromPreset,
  getDailyChecklist,
  getWeeklyCoachReport,
} from '@engine/plan.engine'
import { PLAN_PRESETS, TASK_GUIDES } from '@content/plan/guides'
import { Chess } from 'chess.js'

const ts = await Promise.all(defs.map(load))

test('Mỗi học phần đều có đủ mục tiêu, ví dụ và cách luyện; hướng dẫn khai cuộc viết chung', () => {
  assert.equal(welcomeStory.length, 4)
  assert(
    welcomeStory[0].title.includes('Kế hoạch cải thiện Elo'),
    'Slide mở đầu phải giới thiệu thiết lập kế hoạch cải thiện Elo',
  )
  for (const f of welcomeStory) {
    assert(
      !/duolingo/i.test(f.title + ' ' + f.body),
      'Slide mở đầu không nhắc Duolingo: ' + f.title,
    )
  }
  const keys = [...new Set([...ts.map(guideKey), 'personal'])]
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
  assert.equal(tourStops[0].route, '/')
  assert.equal(tourStops[0].name, 'Kế hoạch')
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
  old.seenGuides = ['italian-white']
  old.settings.lowMotion = true
  const other = fresh()
  other.seenGuides = ['italian-black']
  for (const compact of [false, true]) {
    const copy = await unpack(await pack(old, compact))
    assert.deepEqual(copy.seenGuides, old.seenGuides)
    assert.equal(copy.settings.lowMotion, true)
    assert.deepEqual(merge(copy, other).seenGuides, [
      'italian-white',
      'italian-black',
    ])
  }
})

const t = (id: string) => ts.find((x) => x.id === id)!

test('Các khai cuộc Trắng & Đen đủ 2 giai đoạn (Biến nền tảng + Chiến lược thực chiến), tự mở khóa tuần tự, không lặp biến và không tạo lịch ôn FSRS', () => {
  const expected: Array<[string, 'white' | 'black', number, number]> = [
    ['italian-white', 'white', 11, 52],
    ['english-white', 'white', 9, 36],
    ['modern-black', 'black', 9, 36],
  ]
  assert.equal(ts.filter((x) => x.side === 'white').length, 2)
  assert.equal(ts.filter((x) => x.side === 'black').length, 1)

  const seenLines = new Map<string, string>()
  for (const [id, side, unitCount, lessonCount] of expected) {
    const p = fresh(),
      tr = t(id)
    assert.equal(tr.side, side)
    assert.deepEqual([tr.units.length, sources([tr]).length], [unitCount, lessonCount])

    // Bắt buộc có cả Giai đoạn 1 (biến nền tảng) và Giai đoạn 2 (tối thiểu 2 chương / 8 bài thực chiến chiến lược)
    const stage1Units = tr.units.filter((u) =>
      u.lessons.every((l) => Boolean(l.lines?.length)),
    )
    const stage2Units = tr.units.filter((u) =>
      u.lessons.every((l) => !l.lines?.length && l.activities.length > 0),
    )
    assert(stage1Units.length >= 5, `${id} thiếu chương Giai đoạn 1`)
    assert(stage2Units.length >= 2, `${id} thiếu tối thiểu 2 chương Giai đoạn 2`)
    const stage2Lessons = stage2Units.flatMap((u) => u.lessons)
    assert(
      stage2Lessons.length >= 8,
      `${id} cần ít nhất 8 bài chiến lược/thực chiến Giai đoạn 2`,
    )
    const stage2Kinds = new Set<string>(
      stage2Lessons.flatMap((l) => l.activities.map((a) => a.type)),
    )
    for (const reqKind of [
      'board-quiz',
      'compare-moves',
      'board-spotter',
      'tactical-puzzle',
      'blunder-timer',
      'priority-sort',
      'guess-move',
      'live-stockfish',
    ]) {
      assert(
        stage2Kinds.has(reqKind),
        `${id} Giai đoạn 2 thiếu dạng bài chủ động ${reqKind}`,
      )
    }

    for (let i = 0; i < tr.units.length; i++) {
      assert.equal(
        missing(p, ts, tr, tr.units[i]).length,
        0,
        `Chương ${tr.units[i].id} phải tự mở sau khi xong chương trước`,
      )
      for (const l of tr.units[i].lessons) study(p, l.id, 3)
    }
    assert.equal(percent(p, tr), 100)

    // Không có hai biến khai cuộc nào trùng nguyên văn chuỗi nước đi
    for (const s of sources([tr])) {
      for (const v of s.lesson.lines ?? []) {
        const key = (v.startFen ?? '') + '|' + v.moves.map((m) => m.san).join(' ')
        assert(
          !seenLines.has(key),
          `Biến khai cuộc bị trùng giữa ${seenLines.get(key)} và ${v.id}`,
        )
        seenLines.set(key, v.id)
        // Mọi biến mở rộng (trên 5 nước gốc) phải kết thúc ở nước của người học
        if (v.moves.length > 5) {
          assert.equal(
            v.moves.at(-1)?.actor,
            'user',
            `Biến ${v.id} kết thúc ở nước của đối thủ`,
          )
        }
      }
    }
  }

  // Khai cuộc không tạo thẻ ôn tập FSRS và luôn bị loại khỏi danh sách ôn tập đến hạn
  const eligible = reviewableIds(ts)
  const sampleOpening = t('english-white').units[0].lessons[0].id
  const sampleCore = t('mental-os').units[0].lessons[0].id
  assert.equal(eligible.has(sampleOpening), false)
  assert.equal(eligible.has(sampleCore), true)
  const pr = fresh()
  enqueue(pr, sampleOpening)
  enqueue(pr, sampleCore)
  assert.deepEqual(due(pr, eligible), [sampleCore])
  study(pr, sampleOpening, 3, false, false)
  assert.equal(pr.cards[sampleOpening], undefined)
  assert.equal(pr.mastery[sampleOpening], 1)
})

test('Nước thay thế, bẫy khai cuộc, vào thẳng điểm rẽ nhánh và dữ liệu tua ngược rẽ nhánh', () => {
  const m = t('italian-white').units[1].lessons[1].lines![0].moves
  assert.equal(feedback(m[12], 'Bb3').kind, 'soft')
  assert.equal(feedback(m[12], 'a4').kind, 'good')
  assert.equal(feedback(m[4], 'Nxe5').line?.[0], 'Nxe5')

  const wIntro = t('italian-white').units[0].lessons[0].lines![0]
  assert.equal(branchStart(wIntro, []), 0)
  const wPianissimo = t('italian-white').units[1]
  const wTour = wPianissimo.lessons[2].lines![0]
  const wTourPeers = wPianissimo.lessons
    .slice(0, 3)
    .flatMap((l) => l.lines ?? [])
  assert.equal(branchStart(wTour, wTourPeers), 18) // 10. Nbd2
  assert.equal(wTour.moves[18].san, 'Nbd2')

  // Kiểm tra variantTag phân biệt rõ các biến trong cùng 1 bài (không lặp Re1)
  const spaceLines = wPianissimo.lessons[1].lines!
  assert.deepEqual(
    spaceLines.map((x) => variantTag(x, spaceLines)),
    ['7...Ba7', '7...a5', '7...O-O'],
  )

  // Kiểm tra Khung cơ bản (Unit 2 L1) rẽ nhánh đúng ở 6...a6 thay vì nhập thành ngắn (6...O-O) và không gọi O-O là "vua g8"
  const wPlans = t('italian-white').units[0].lessons[3].lines![0]
  const wFrame = wPianissimo.lessons[0].lines![0]
  const frameBranch = describeBranch(wFrame, [wPlans])
  assert(frameBranch)
  assert.equal(frameBranch.moveNotation, '6...a6')
  assert.equal(frameBranch.altNotation, '6...O-O')
  assert.equal(frameBranch.altMove?.phrase, 'nhập thành ngắn')
  assert.equal(frameBranch.divMove.phrase, 'tốt a6')
  assert.equal(branchStart(wFrame, [wPlans]), 12) // 7. Bb3 ngay sau 6...a6

  // Kiểm tra 7. Bb3 hiển thị mối đe dọa thực tế (b7->b5, c6->a5) và không vẽ đè hộp vuông lên ô trống b3
  const bb3Step = wFrame.moves[12]
  assert.equal(bb3Step.san, 'Bb3')
  assert(bb3Step.visuals?.some((x) => x.from === 'b7' && x.to === 'b5'))
  assert(bb3Step.visuals?.some((x) => x.from === 'c6' && x.to === 'a5'))
  assert(!bb3Step.visuals?.some((x) => !x.from && x.to === 'b3'))

  // Kiểm tra branchStart KHÔNG tele lùi về trước điểm rẽ nhánh 7...a5 (phải đứng ngay 8. Re1 = ply 14)
  const spaceV2Branch = describeBranch(spaceLines[1], [
    { ...spaceLines[0], title: 'Biến 1' },
  ])
  assert(spaceV2Branch)
  assert.equal(spaceV2Branch.by, 'opponent')
  assert.equal(spaceV2Branch.moveNotation, '7...a5')
  assert.equal(spaceV2Branch.altNotation, '7...Ba7')
  assert.equal(spaceV2Branch.refTitle, 'Biến 1')
  assert.equal(spaceV2Branch.replyNotation, '8. Re1')
  assert.equal(spaceV2Branch.altMove?.from, 'c5')
  assert.equal(spaceV2Branch.altMove?.to, 'a7')
  assert.equal(spaceV2Branch.altMove?.pieceName, 'tượng')
  assert.equal(spaceV2Branch.divMove.from, 'a6')
  assert.equal(spaceV2Branch.divMove.to, 'a5')
  assert.equal(spaceV2Branch.divMove.pieceName, 'tốt')
  assert.equal(spaceV2Branch.commonSans.length, 13)
  assert.equal(
    branchStart(spaceLines[1], [{ ...spaceLines[0], title: 'Biến 1' }]),
    14,
  )

  const sharpEarly = t('italian-white').units[2].lessons[0].lines![0]
  const sharpBranch = describeBranch(
    sharpEarly,
    t('italian-white')
      .units.slice(0, 2)
      .flatMap((u) => u.lessons.flatMap((l) => l.lines ?? [])),
  )
  assert(sharpBranch)
  assert.equal(sharpBranch.by, 'opponent')
  assert.equal(sharpBranch.moveNotation, '5...d5')
  assert.equal(sharpBranch.altNotation, '5...d6')
  assert.equal(sharpBranch.replyNotation, '6. exd5')
  assert.equal(sharpBranch.refTitle, 'Năm việc cần nhớ')

  const modernA3 = wPianissimo.lessons[3].lines![0]
  const modernBranch = describeBranch(modernA3, wTourPeers)
  assert(modernBranch)
  assert.equal(modernBranch.by, 'user')
  assert.equal(modernBranch.moveNotation, '10. Na3')
  assert.equal(modernBranch.altNotation, '10. Nbd2')
  assert.equal(modernBranch.altMove?.from, 'b1')
  assert.equal(modernBranch.altMove?.to, 'd2')
  assert.equal(modernBranch.altMove?.pieceName, 'mã')
  assert.equal(modernBranch.divMove.from, 'b1')
  assert.equal(modernBranch.divMove.to, 'a3')
  assert.equal(modernBranch.divMove.pieceName, 'mã')

  for (const track of ts.filter((x) => x.side)) {
    for (let ui = 0; ui < track.units.length; ui++) {
      const u = track.units[ui]
      for (let li = 0; li < u.lessons.length; li++) {
        const peers = [
          ...track.units
            .slice(0, ui)
            .flatMap((unit) => unit.lessons.flatMap((l) => l.lines ?? [])),
          ...u.lessons.slice(0, li + 1).flatMap((l) => l.lines ?? []),
        ]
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

test('Gộp, chống trùng UUID, đổi ID khi nâng cấp v1 → v4', () => {
  const a = fresh()
  study(a, 'italian-w-u3-moller', 3)
  a.schemaVersion = 1
  const b = migrate(a)
  assert.equal(b.schemaVersion, 4)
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

test('Điều kiện chéo, miễn thi vượt cấp và khám phá tự do', () => {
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
})

test('Thi vượt cấp 8 câu có nguồn hợp lệ và thay máy khi ngoại tuyến', () => {
  const p = fresh()
  const q = generate(p, ts, 'all', 'pawn-structures', true)
  assert.equal(q.questions.length, 8)
  assert(!q.questions.some((x) => x.item.type === 'live-stockfish'))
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

test('Thực hành giữ đủ các dạng bài tập giàu tương tác (đã bỏ vision-gym tự chế)', () => {
  const seen = new Set<string>()
  for (const s of sources(ts)) {
    const a = boardPractice(s.lesson)
    if (s.lesson.lines) {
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
    'live-stockfish',
    'guess-move',
    'priority-sort',
  ])
    assert(seen.has(kind), 'Thiếu dạng bài tập ' + kind)
  assert(!seen.has('vision-gym'), 'Không còn widget vision-gym tự chế')
})

test('Nâng cấp v2/v3 → v4 và mang toàn bộ Kế hoạch, mốc Elo, Tầm nhìn qua sao lưu', async () => {
  const p = fresh()
  const id = 'italian-w-first'
  study(p, id, 3)
  const old = JSON.parse(JSON.stringify(p))
  old.schemaVersion = 3
  delete old.plan
  delete old.accounts
  delete old.elo
  const a = migrate(old)
  assert.equal(a.schemaVersion, 4)
  assert.equal(a.plan.configured, false)
  a.accounts.lichess = 'hoang_li'
  a.accounts.chesscom = 'hoang_cc'
  a.plan = buildPlanFromPreset('standard', 'intermediate', '2026-12-01', true)
  applyRatingsToProgress(a, { lichess_rapid: 1500, chesscom_rapid: 1320 }, '2026-12-01')
  applyRatingsToProgress(a, { lichess_rapid: 1565, chesscom_rapid: 1350 }, '2026-12-26')
  a.visionLogs.push({
    id: 'v1',
    date: '2026-12-26',
    level: 1,
    score: 28,
    durationSec: 30,
    platform: 'lichess',
  })
  const summary = getEloSummary(a)
  assert.equal(summary.delta, 65)
  assert.equal(summary.allSources.length, 2)
  for (const compact of [true, false]) {
    const printed = await pack(a, compact)
    const b = await unpack(printed)
    assert.equal(b.accounts.lichess, 'hoang_li')
    assert.equal(b.accounts.chesscom, 'hoang_cc')
    assert.equal(b.plan.includeDuolingo, true)
    assert.equal(getEloSummary(b).delta, 65)
    assert.equal(b.visionLogs.length, 1)
    assert.equal(b.visionLogs[0].score, 28)
  }
})

test('Đồng bộ parser Lichess NDJSON & Chess.com PGN phát hiện đi vội, cháy giờ và khai cuộc', () => {
  const now = Date.now()
  // Lichess Rapid 15+10 loss after 15 moves with 600s/900s (67%) left => too_fast!
  const liLine = JSON.stringify({
    id: 'abc12345',
    rated: true,
    speed: 'rapid',
    perf: 'rapid',
    createdAt: now - 3600_000,
    lastMoveAt: now - 3000_000,
    winner: 'black',
    players: {
      white: { user: { name: 'Hero' }, rating: 1550, ratingDiff: -8 },
      black: { user: { name: 'Rival' }, rating: 1560 },
    },
    clock: { initial: 900, increment: 10 },
    opening: { eco: 'B20', name: 'Sicilian Defense: Bowdler Attack' },
    moves: Array(30).fill('e4').join(' '),
    clocks: Array(30).fill(60000), // 600s in centiseconds
  })
  const liGames = parseLichessNdjson(liLine + '\n', 'hero')
  assert.equal(liGames.length, 1)
  assert.equal(liGames[0].result, 'loss')
  assert.equal(liGames[0].clockFlag, 'too_fast')
  assert.equal(liGames[0].opening, 'Sicilian Defense: Bowdler Attack')
  assert.equal(liGames[0].timeControl, '15+10')

  // Chess.com Rapid 15+10 loss with early time trouble (<45s before move 25)
  const ccGames = parseChesscomGames(
    [
      {
        url: 'https://www.chess.com/game/live/999999',
        end_time: Math.floor(now / 1000) - 1800,
        rated: true,
        rules: 'chess',
        time_control: '900+10',
        time_class: 'rapid',
        eco: 'https://www.chess.com/openings/Italian-Game-Giuoco-Piano',
        white: { username: 'Rival', rating: 1400, result: 'win' },
        black: { username: 'Hero', rating: 1390, result: 'resigned' },
        pgn:
          '[ECO "C50"]\n1. e4 {[%clk 0:15:00]} 1... e5 {[%clk 0:14:50]} ' +
          Array.from(
            { length: 12 },
            (_, i) =>
              `${i + 2}. Nf3 {[%clk 0:14:00]} ${i + 2}... Nc6 {[%clk 0:00:30]}`,
          ).join(' '),
      },
    ],
    'hero',
    0,
  )
  assert.equal(ccGames.length, 1)
  assert.equal(ccGames[0].result, 'loss')
  assert.equal(ccGames[0].clockFlag, 'time_trouble')
  assert.equal(ccGames[0].opening, 'Italian Game Giuoco Piano')
})

test('Chế độ Kế hoạch: mọi gói & mục checklist đều có hướng dẫn từng bước, hỗ trợ Ngày bận, Duolingo và Stop-Loss', () => {
  assert.equal(PLAN_PRESETS.length, 5)
  for (const [k, g] of Object.entries(TASK_GUIDES)) {
    assert(g.whatIsIt.length > 20, k + ' thiếu giải thích')
    assert(g.steps.length >= 2, k + ' cần ít nhất 2 bước thực hiện')
  }
  const p = fresh()
  const today = '2026-12-23' // Wednesday (T4, non-rest for standard)
  p.plan = buildPlanFromPreset('standard', 'intermediate', today, true)
  const normalDay = getDailyChecklist(p, ts, today)
  assert(!normalDay.isRestDay)
  assert(normalDay.items.some((x) => x.kind === 'duolingo'))
  assert(normalDay.items.some((x) => x.kind === 'tactics_calc' || x.kind === 'woodpecker'))

  // Busy day condenses checklist cleanly
  p.plan.busyDays.push(today)
  const busy = getDailyChecklist(p, ts, today)
  assert.equal(busy.isBusyDay, true)
  assert(busy.items.length <= 3)

  // Stop-Loss triggers on 2 consecutive rated losses today
  p.recentGames = [
    {
      id: 'li:1',
      platform: 'lichess',
      url: 'https://lichess.org/1',
      playedAt: Date.now() - 1000,
      day: today,
      perf: 'rapid',
      rated: true,
      initialSec: 900,
      incrementSec: 10,
      timeControl: '15+10',
      side: 'white',
      opponent: 'a',
      result: 'loss',
      movesCount: 25,
      clockFlag: 'too_fast',
    },
    {
      id: 'li:2',
      platform: 'lichess',
      url: 'https://lichess.org/2',
      playedAt: Date.now() - 2000,
      day: today,
      perf: 'rapid',
      rated: true,
      initialSec: 900,
      incrementSec: 10,
      timeControl: '15+10',
      side: 'black',
      opponent: 'b',
      result: 'loss',
      movesCount: 28,
      clockFlag: 'too_fast',
    },
  ]
  // Ensure review-linked rev: mistakes are not double-counted in topLeaks
  p.gameReviews.push({
    id: 'r1',
    gameId: 'li:1',
    date: today,
    platform: 'lichess',
    opponent: 'a',
    timeControl: '15+10',
    result: 'loss',
    selfChecked: true,
    engineChecked: true,
    tags: ['Biếu quân'],
    lesson: 'Quét CCT trước khi đi',
  })
  p.mistakes.push({ id: 'rev:r1:Biếu quân', day: today, tag: 'Biếu quân' })
  const rep = getWeeklyCoachReport(p, ts, today)
  assert.equal(rep.stopLossTriggered, true)
  assert.equal(rep.clockAlert?.kind, 'too_fast')
  assert.equal(rep.unreviewedLosses.length, 1)
  assert.equal(rep.topLeaks[0]?.count, 1)
})

test('Không còn bài tập trùng lặp, lý thuyết đủ cấu trúc 2000+, khai cuộc Ý hết lời giải thích mẫu và 3 chặng cân bằng 4-3-2', () => {
  const seenPuzzles = new Map<string, string>()
  for (const s of sources(ts)) {
    if (s.lesson.lines) {
      for (const v of s.lesson.lines) {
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
        [
          'tactical-puzzle',
          'real-intuition',
          'blunder-timer',
          'compare-moves',
        ].includes(a.type)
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
