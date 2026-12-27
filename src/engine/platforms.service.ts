import type { Progress } from '@models/progress.types'
import type {
  EloSourceKey,
  SyncedGame,
} from '@models/plan.types'
import { day } from './fsrs.engine'

export const ELO_SOURCE_LABELS: Record<EloSourceKey, string> = {
  lichess_rapid: 'Lichess Rapid',
  lichess_classical: 'Lichess Classical',
  lichess_blitz: 'Lichess Blitz',
  chesscom_rapid: 'Chess.com Rapid',
  chesscom_blitz: 'Chess.com Blitz',
  manual: 'Elo tự nhập',
}

export type SyncStatusCode = 'ok' | 'not_found' | 'error' | 'cors_or_error'

export interface PlatformProfileResult {
  ok: boolean
  status: SyncStatusCode
  ratings: Partial<Record<EloSourceKey, number>>
  username: string
  message?: string
}

function cleanUser(u: string) {
  return u.trim().replace(/^@+/, '')
}

function localDayFromMs(ms: number) {
  return day(new Date(ms))
}

function evalClockFlag(
  initialSec: number,
  movesCount: number,
  result: 'win' | 'loss' | 'draw',
  playerClocksSec: number[],
): { flag: 'too_fast' | 'time_trouble' | 'ok'; remainingPct?: number } {
  if (!initialSec || initialSec < 600 || !playerClocksSec.length)
    return { flag: 'ok' }
  const finalClock = playerClocksSec[playerClocksSec.length - 1]
  const remainingPct = Math.round(
    Math.min(100, Math.max(0, (finalClock / initialSec) * 100)),
  )
  // NM Dan Heisman: Losing a slow game (10+ min) after move 12 with >50% time remaining = rushing
  if (result === 'loss' && movesCount >= 12 && remainingPct >= 52) {
    return { flag: 'too_fast', remainingPct }
  }
  // Severe early time trouble: dropping below 10% of initial clock before move 25
  const earlySlice = playerClocksSec.slice(0, 25)
  if (
    earlySlice.length >= 10 &&
    earlySlice.some((sec) => sec < Math.max(45, initialSec * 0.1))
  ) {
    return { flag: 'time_trouble', remainingPct }
  }
  return { flag: 'ok', remainingPct }
}

/** Parse Lichess NDJSON games response into normalized SyncedGame records */
export function parseLichessNdjson(
  ndjson: string,
  username: string,
): SyncedGame[] {
  const me = cleanUser(username).toLowerCase()
  const out: SyncedGame[] = []
  for (const raw of ndjson.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    try {
      const g = JSON.parse(line)
      if (!g.id || !g.players) continue
      const wName = (
        g.players.white?.user?.name ??
        g.players.white?.user?.id ??
        ''
      ).toLowerCase()
      const bName = (
        g.players.black?.user?.name ??
        g.players.black?.user?.id ??
        ''
      ).toLowerCase()
      const isWhite = wName === me
      const isBlack = bName === me
      if (!isWhite && !isBlack) continue
      const side: 'white' | 'black' = isWhite ? 'white' : 'black'
      const myPlayer = isWhite ? g.players.white : g.players.black
      const oppPlayer = isWhite ? g.players.black : g.players.white
      const result: 'win' | 'loss' | 'draw' = !g.winner
        ? 'draw'
        : g.winner === side
          ? 'win'
          : 'loss'
      const initialSec = Number(g.clock?.initial ?? 0)
      const incrementSec = Number(g.clock?.increment ?? 0)
      const tcLabel = initialSec
        ? `${Math.round(initialSec / 60)}+${incrementSec}`
        : g.speed || 'rapid'
      const perfRaw = String(g.perf || g.speed || 'other').toLowerCase()
      const perf: SyncedGame['perf'] =
        perfRaw === 'rapid' ||
        perfRaw === 'classical' ||
        perfRaw === 'blitz' ||
        perfRaw === 'bullet'
          ? perfRaw
          : 'other'
      const movesStr = typeof g.moves === 'string' ? g.moves.trim() : ''
      const plies = movesStr ? movesStr.split(/\s+/).length : 0
      const movesCount = Math.ceil(plies / 2)
      // Lichess clocks array is in centiseconds per ply (white=even idx, black=odd idx)
      const playerClocksSec: number[] = Array.isArray(g.clocks)
        ? g.clocks
            .filter((_: unknown, idx: number) =>
              isWhite ? idx % 2 === 0 : idx % 2 === 1,
            )
            .map((cs: number) => Number(cs) / 100)
        : []
      const { flag, remainingPct } = evalClockFlag(
        initialSec,
        movesCount,
        result,
        playerClocksSec,
      )
      const playedAt = Number(g.lastMoveAt || g.createdAt || Date.now())
      out.push({
        id: 'li:' + g.id,
        platform: 'lichess',
        url: 'https://lichess.org/' + g.id + (isBlack ? '/black' : ''),
        playedAt,
        day: localDayFromMs(playedAt),
        perf,
        rated: Boolean(g.rated),
        initialSec,
        incrementSec,
        timeControl: tcLabel,
        side,
        opponent:
          oppPlayer?.user?.name ??
          oppPlayer?.user?.id ??
          (oppPlayer?.aiLevel ? 'Stockfish Lv.' + oppPlayer.aiLevel : 'Đối thủ'),
        opponentRating:
          typeof oppPlayer?.rating === 'number' ? oppPlayer.rating : undefined,
        myRating:
          typeof myPlayer?.rating === 'number' ? myPlayer.rating : undefined,
        ratingDiff:
          typeof myPlayer?.ratingDiff === 'number'
            ? myPlayer.ratingDiff
            : undefined,
        result,
        movesCount,
        opening: g.opening?.name,
        eco: g.opening?.eco,
        clockFlag: flag,
        remainingPct,
      })
    } catch {
      // Skip malformed line
    }
  }
  return out.sort((a, b) => b.playedAt - a.playedAt)
}

function parseClockStr(clk: string): number {
  const parts = clk.split(':').map(Number)
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2]
  if (parts.length === 2) return parts[0] * 60 + parts[1]
  return Number(clk) || 0
}

function openingNameFromEcoUrl(url?: string): string | undefined {
  if (!url) return undefined
  const slug = url.split('/openings/')[1]?.split('?')[0]
  if (!slug) return undefined
  return decodeURIComponent(slug)
    .replace(/-\d+\..*$/, '')
    .replace(/-/g, ' ')
    .trim()
}

/** Parse Chess.com monthly games array into normalized SyncedGame records */
export function parseChesscomGames(
  games: unknown[],
  username: string,
  sinceMs = 0,
): SyncedGame[] {
  const me = cleanUser(username).toLowerCase()
  const out: SyncedGame[] = []
  for (const item of games) {
    if (!item || typeof item !== 'object') continue
    const g = item as Record<string, any>
    if (g.rules && g.rules !== 'chess') continue
    const playedAt = Number(g.end_time || 0) * 1000
    if (!playedAt || playedAt < sinceMs) continue
    const wName = String(g.white?.username ?? '').toLowerCase()
    const bName = String(g.black?.username ?? '').toLowerCase()
    const isWhite = wName === me
    const isBlack = bName === me
    if (!isWhite && !isBlack) continue
    const side: 'white' | 'black' = isWhite ? 'white' : 'black'
    const myPlayer = isWhite ? g.white : g.black
    const oppPlayer = isWhite ? g.black : g.white
    const myRes = String(myPlayer?.result ?? '')
    const result: 'win' | 'loss' | 'draw' =
      myRes === 'win'
        ? 'win'
        : [
              'agreed',
              'repetition',
              'stalemate',
              'insufficient',
              '50move',
              'timevsinsufficient',
            ].includes(myRes)
          ? 'draw'
          : 'loss'
    const tcParts = String(g.time_control ?? '').split('+')
    const initialSec = Number(tcParts[0]) || 0
    const incrementSec = Number(tcParts[1]) || 0
    const tcLabel = initialSec
      ? `${Math.round(initialSec / 60)}+${incrementSec}`
      : String(g.time_class || 'rapid')
    const tcClass = String(g.time_class || 'other').toLowerCase()
    const perf: SyncedGame['perf'] =
      tcClass === 'rapid' || tcClass === 'blitz' || tcClass === 'bullet'
        ? tcClass
        : initialSec >= 1800
          ? 'classical'
          : 'other'
    const pgn = typeof g.pgn === 'string' ? g.pgn : ''
    const clkMatches = Array.from(
      pgn.matchAll(/\[%clk\s+([0-9:.]+)\]/g),
      (m) => parseClockStr(m[1]),
    )
    const movesCount = Math.max(
      Math.ceil(clkMatches.length / 2),
      Array.from(pgn.matchAll(/\b\d+\.\s+[A-Za-zO]/g)).length,
    )
    const playerClocksSec = clkMatches.filter((_, idx) =>
      isWhite ? idx % 2 === 0 : idx % 2 === 1,
    )
    const { flag, remainingPct } = evalClockFlag(
      initialSec,
      movesCount,
      result,
      playerClocksSec,
    )
    const ecoMatch = pgn.match(/\[ECO\s+"([^"]+)"\]/)
    const urlStr = String(g.url || '')
    const gameKey = urlStr.split('/').pop() || String(g.end_time)
    out.push({
      id: 'cc:' + gameKey,
      platform: 'chesscom',
      url: urlStr || 'https://www.chess.com/games/archive/' + me,
      playedAt,
      day: localDayFromMs(playedAt),
      perf,
      rated: Boolean(g.rated),
      initialSec,
      incrementSec,
      timeControl: tcLabel,
      side,
      opponent: String(oppPlayer?.username ?? 'Đối thủ'),
      opponentRating:
        typeof oppPlayer?.rating === 'number' ? oppPlayer.rating : undefined,
      myRating:
        typeof myPlayer?.rating === 'number' ? myPlayer.rating : undefined,
      result,
      movesCount,
      opening: openingNameFromEcoUrl(g.eco),
      eco: ecoMatch?.[1],
      clockFlag: flag,
      remainingPct,
    })
  }
  return out.sort((a, b) => b.playedAt - a.playedAt)
}

export async function fetchLichessProfile(
  username: string,
): Promise<PlatformProfileResult> {
  const u = cleanUser(username)
  if (!u)
    return { ok: false, status: 'not_found', ratings: {}, username: '' }
  try {
    const res = await fetch(
      `https://lichess.org/api/user/${encodeURIComponent(u)}`,
      { headers: { Accept: 'application/json' } },
    )
    if (res.status === 404) {
      return {
        ok: false,
        status: 'not_found',
        ratings: {},
        username: u,
        message: `Không tìm thấy tài khoản Lichess "${u}".`,
      }
    }
    if (!res.ok) {
      return {
        ok: false,
        status: 'error',
        ratings: {},
        username: u,
        message: `Lichess tạm phản hồi lỗi (${res.status}).`,
      }
    }
    const data = await res.json()
    const ratings: Partial<Record<EloSourceKey, number>> = {}
    if (typeof data.perfs?.rapid?.rating === 'number')
      ratings.lichess_rapid = data.perfs.rapid.rating
    if (typeof data.perfs?.classical?.rating === 'number')
      ratings.lichess_classical = data.perfs.classical.rating
    if (typeof data.perfs?.blitz?.rating === 'number')
      ratings.lichess_blitz = data.perfs.blitz.rating
    return {
      ok: true,
      status: 'ok',
      ratings,
      username: data.username || u,
    }
  } catch {
    return {
      ok: false,
      status: 'error',
      ratings: {},
      username: u,
      message: 'Không kết nối được tới Lichess. Kiểm tra mạng và thử lại.',
    }
  }
}

export async function fetchLichessGames(
  username: string,
  daysBack = 14,
  max = 35,
): Promise<SyncedGame[]> {
  const u = cleanUser(username)
  if (!u) return []
  const since = Date.now() - daysBack * 86400000
  const url =
    `https://lichess.org/api/games/user/${encodeURIComponent(u)}` +
    `?since=${since}&max=${max}&perfType=rapid,classical,blitz&opening=true&clocks=true`
  const res = await fetch(url, {
    headers: { Accept: 'application/x-ndjson' },
  })
  if (!res.ok) throw Error(`Lichess games HTTP ${res.status}`)
  const text = await res.text()
  return parseLichessNdjson(text, u)
}

export async function fetchChesscomProfile(
  username: string,
): Promise<PlatformProfileResult> {
  const u = cleanUser(username).toLowerCase()
  if (!u)
    return { ok: false, status: 'not_found', ratings: {}, username: '' }
  try {
    // Simple GET without custom headers avoids CORS preflight issues on Chess.com PubAPI
    const res = await fetch(
      `https://api.chess.com/pub/player/${encodeURIComponent(u)}/stats`,
    )
    if (res.status === 404) {
      return {
        ok: false,
        status: 'not_found',
        ratings: {},
        username: u,
        message: `Không tìm thấy tài khoản Chess.com "${u}".`,
      }
    }
    if (!res.ok) {
      return {
        ok: false,
        status: 'cors_or_error',
        ratings: {},
        username: u,
        message: `Chess.com tạm không phản hồi (${res.status}). Bạn vẫn có thể nhập Elo thủ công.`,
      }
    }
    const data = await res.json()
    const ratings: Partial<Record<EloSourceKey, number>> = {}
    if (typeof data.chess_rapid?.last?.rating === 'number')
      ratings.chesscom_rapid = data.chess_rapid.last.rating
    if (typeof data.chess_blitz?.last?.rating === 'number')
      ratings.chesscom_blitz = data.chess_blitz.last.rating
    return { ok: true, status: 'ok', ratings, username: u }
  } catch {
    return {
      ok: false,
      status: 'cors_or_error',
      ratings: {},
      username: u,
      message:
        'Chess.com tạm không đồng bộ trực tiếp từ trình duyệt được. Dữ liệu cũ vẫn được giữ và bạn có thể nhập nhanh Elo thủ công.',
    }
  }
}

export async function fetchChesscomGames(
  username: string,
  daysBack = 14,
  max = 35,
): Promise<SyncedGame[]> {
  const u = cleanUser(username).toLowerCase()
  if (!u) return []
  const sinceMs = Date.now() - daysBack * 86400000
  const now = new Date()
  const months: [number, number][] = [[now.getFullYear(), now.getMonth() + 1]]
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  if (now.getDate() <= daysBack) {
    months.push([prev.getFullYear(), prev.getMonth() + 1])
  }
  const all: SyncedGame[] = []
  // Sequential fetch as recommended by Chess.com Published-Data API
  for (const [y, m] of months) {
    const mm = String(m).padStart(2, '0')
    const res = await fetch(
      `https://api.chess.com/pub/player/${encodeURIComponent(u)}/games/${y}/${mm}`,
    )
    if (!res.ok) continue
    const json = await res.json()
    if (Array.isArray(json.games)) {
      all.push(...parseChesscomGames(json.games, u, sinceMs))
    }
    if (all.length >= max) break
  }
  return all.sort((a, b) => b.playedAt - a.playedAt).slice(0, max)
}

export function applyRatingsToProgress(
  draft: Progress,
  ratings: Partial<Record<EloSourceKey, number>>,
  today = day(),
) {
  const now = Date.now()
  for (const [k, val] of Object.entries(ratings) as [EloSourceKey, number][]) {
    if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) continue
    const rating = Math.round(val)
    if (!draft.elo.baselineBySource[k]) {
      draft.elo.baselineBySource[k] = { rating, date: today }
    }
    draft.elo.currentBySource[k] = { rating, updatedAt: now }
    const idx = draft.elo.snapshots.findIndex(
      (s) => s.source === k && s.date === today,
    )
    if (idx >= 0) draft.elo.snapshots[idx].rating = rating
    else draft.elo.snapshots.push({ date: today, rating, source: k })
  }
  draft.elo.snapshots.sort((a, b) => a.date.localeCompare(b.date))
  if (draft.elo.snapshots.length > 365) {
    draft.elo.snapshots = draft.elo.snapshots.slice(-365)
  }
  // Pick a populated primarySource if the current primarySource has no data
  if (!draft.elo.currentBySource[draft.accounts.primarySource]) {
    const priority: EloSourceKey[] = [
      'lichess_rapid',
      'chesscom_rapid',
      'lichess_classical',
      'lichess_blitz',
      'chesscom_blitz',
      'manual',
    ]
    const found = priority.find((k) => draft.elo.currentBySource[k])
    if (found) draft.accounts.primarySource = found
  }
}

export interface SyncOutcome {
  ok: boolean
  skipped?: boolean
  ratings: Partial<Record<EloSourceKey, number>>
  games: SyncedGame[]
  status: NonNullable<Progress['accounts']['lastSyncStatus']>
}

export async function syncLinkedPlatforms(
  p: Progress,
  force = false,
): Promise<SyncOutcome> {
  const li = cleanUser(p.accounts.lichess)
  const cc = cleanUser(p.accounts.chesscom)
  if (!li && !cc) {
    return { ok: false, skipped: true, ratings: {}, games: [], status: {} }
  }
  if (
    !force &&
    p.accounts.lastSyncedAt &&
    Date.now() - p.accounts.lastSyncedAt < 180_000
  ) {
    return {
      ok: true,
      skipped: true,
      ratings: {},
      games: p.recentGames,
      status: p.accounts.lastSyncStatus ?? {},
    }
  }
  const ratings: Partial<Record<EloSourceKey, number>> = {}
  const games: SyncedGame[] = []
  const status: NonNullable<Progress['accounts']['lastSyncStatus']> = {}
  const messages: string[] = []

  if (li) {
    const prof = await fetchLichessProfile(li)
    status.lichess = prof.status
    if (prof.ok) {
      Object.assign(ratings, prof.ratings)
      try {
        games.push(...(await fetchLichessGames(li, 14, 35)))
      } catch {
        messages.push('Đã lấy Elo Lichess, tạm chưa tải được danh sách ván.')
      }
    } else if (prof.message) {
      messages.push(prof.message)
    }
  }

  if (cc) {
    const prof = await fetchChesscomProfile(cc)
    status.chesscom = prof.status
    if (prof.ok) {
      Object.assign(ratings, prof.ratings)
      try {
        games.push(...(await fetchChesscomGames(cc, 14, 35)))
      } catch {
        messages.push('Đã lấy Elo Chess.com, tạm chưa tải được danh sách ván.')
      }
    } else if (prof.message) {
      messages.push(prof.message)
    }
  }

  if (messages.length) status.message = messages.join(' ')
  const mergedGames = Array.from(
    new Map([...p.recentGames, ...games].map((g) => [g.id, g])).values(),
  )
    .sort((a, b) => b.playedAt - a.playedAt)
    .slice(0, 50)

  return {
    ok: status.lichess === 'ok' || status.chesscom === 'ok',
    ratings,
    games: mergedGames,
    status,
  }
}

export interface EloSummary {
  source: EloSourceKey
  label: string
  current?: number
  baseline?: number
  baselineDate?: string
  delta: number
  allSources: {
    source: EloSourceKey
    label: string
    current: number
    baseline: number
    delta: number
    baselineDate: string
  }[]
}

export function getEloSummary(p: Progress): EloSummary {
  const order: EloSourceKey[] = [
    'lichess_rapid',
    'chesscom_rapid',
    'lichess_classical',
    'lichess_blitz',
    'chesscom_blitz',
    'manual',
  ]
  const allSources = order
    .filter((k) => p.elo.currentBySource[k] && p.elo.baselineBySource[k])
    .map((k) => {
      const cur = p.elo.currentBySource[k]!.rating
      const base = p.elo.baselineBySource[k]!
      return {
        source: k,
        label: ELO_SOURCE_LABELS[k],
        current: cur,
        baseline: base.rating,
        delta: cur - base.rating,
        baselineDate: base.date,
      }
    })
  const primary =
    allSources.find((x) => x.source === p.accounts.primarySource) ??
    allSources[0]
  return {
    source: primary?.source ?? p.accounts.primarySource,
    label: primary?.label ?? ELO_SOURCE_LABELS[p.accounts.primarySource],
    current: primary?.current,
    baseline: primary?.baseline,
    baselineDate: primary?.baselineDate,
    delta: primary?.delta ?? 0,
    allSources,
  }
}

/** Estimate an internal Rapid-equivalent strength tier (never shown as lesson labels) */
export function estimateCoachingStage(
  p: Progress,
): 'foundation' | 'intermediate' | 'advanced' {
  const s = getEloSummary(p)
  if (!s.current) return 'intermediate'
  // Lichess ratings run roughly ~200 points above Chess.com Rapid around 1300-1900
  const equiv = s.source.startsWith('lichess') ? s.current - 200 : s.current
  if (equiv < 1200) return 'foundation'
  if (equiv < 1650) return 'intermediate'
  return 'advanced'
}
