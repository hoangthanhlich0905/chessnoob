import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react'
import type { Progress } from '@models/progress.types'
import type {
  EloSourceKey,
  FocusAreaId,
  SyncedGame,
} from '@models/plan.types'
import {
  CONCEPT_GUIDES,
  FOCUS_AREAS,
  REVIEW_ERROR_TAGS,
  TASK_GUIDES,
  getExternalLinks,
} from '@content/plan/guides'
import type { DailyChecklistItem } from '@engine/plan.engine'
import {
  ELO_SOURCE_LABELS,
  applyRatingsToProgress,
  getEloSummary,
} from '@engine/platforms.service'
import { day } from '@engine/fsrs.engine'
import { edit } from '@engine/storage.db'
import { Pop } from '@shared/ui'

/** 1. Detailed click-to-open Guide + Result Recorder modal for ANY checklist item */
export function TaskGuideModal({
  item,
  p,
  dateStr,
  onClose,
  onOpenGameReview,
}: {
  item: DailyChecklistItem
  p: Progress
  dateStr: string
  onClose: () => void
  onOpenGameReview: () => void
}) {
  const guide = TASK_GUIDES[item.kind]
  const extLinks = getExternalLinks(item.kind, p.accounts.preferredTrainer)
  const existing = item.log
  const prompt = guide.resultPrompt

  const [score, setScore] = useState(
    existing?.score !== undefined ? String(existing.score) : '',
  )
  const [unit, setUnit] = useState<'sec' | 'min'>(
    existing?.unit ?? prompt?.defaultUnit ?? 'min',
  )
  const [durationVal, setDurationVal] = useState(() => {
    if (existing?.durationSec) {
      return (existing.unit ?? prompt?.defaultUnit) === 'sec'
        ? String(existing.durationSec)
        : String(Math.max(1, Math.round(existing.durationSec / 60)))
    }
    return String(prompt?.defaultDuration ?? item.minutes)
  })
  const [note, setNote] = useState(existing?.note ?? '')

  const level1PBs = p.visionLogs
    .filter((v) => v.level === 1 && v.durationSec > 0)
    .map((v) => Math.round((v.score * 30) / Math.max(5, v.durationSec)))
  const currentPB = level1PBs.length ? Math.max(...level1PBs) : undefined

  async function saveCompletion(markDone = true) {
    const scoreNum = score.trim() === '' ? undefined : Number(score)
    const durNum = Number(durationVal)
    const durationSec =
      Number.isFinite(durNum) && durNum > 0
        ? unit === 'sec'
          ? Math.round(durNum)
          : Math.round(durNum * 60)
        : undefined
    const cleanScore =
      scoreNum !== undefined && Number.isFinite(scoreNum) && scoreNum >= 0
        ? scoreNum
        : undefined

    await edit((d) => {
      if (!d.planLogs[dateStr]) d.planLogs[dateStr] = {}
      if (!markDone) {
        delete d.planLogs[dateStr][item.id]
        return
      }
      d.planLogs[dateStr][item.id] = {
        done: true,
        mode: 'manual',
        completedAt: Date.now(),
        score: cleanScore,
        durationSec,
        unit,
        note: note.trim() || undefined,
      }
      // Record Vision PB log
      if (item.kind === 'vision' && cleanScore !== undefined) {
        d.visionLogs.push({
          id: crypto.randomUUID(),
          date: dateStr,
          level: d.plan.visionLevel,
          score: cleanScore,
          durationSec: durationSec ?? 30,
          platform:
            d.accounts.preferredTrainer === 'chesscom'
              ? 'chesscom'
              : d.plan.visionLevel === 1
                ? 'lichess'
                : 'mental',
          note: note.trim() || undefined,
        })
      }
      // Update Woodpecker cycle progress
      if (item.kind === 'woodpecker' && cleanScore !== undefined) {
        d.woodpecker.active = true
        d.woodpecker.solvedInCycle = Math.min(
          d.woodpecker.totalPuzzles,
          d.woodpecker.solvedInCycle + cleanScore,
        )
      }
    })
    onClose()
  }

  async function advanceWoodpeckerCycle() {
    const startMs = new Date(p.woodpecker.cycleStartedAt).getTime()
    const daysTaken = Math.max(
      1,
      Math.round((Date.now() - startMs) / 86400000),
    )
    await edit((d) => {
      d.woodpecker.history.push({
        cycle: d.woodpecker.cycle,
        days: daysTaken,
        accuracy: 90,
        finishedAt: day(),
      })
      d.woodpecker.cycle += 1
      d.woodpecker.solvedInCycle = 0
      d.woodpecker.cycleStartedAt = day()
    })
  }

  return (
    <Pop title={item.title} close={onClose}>
      <div className="stack taskGuideBody">
        <div className="inline wrap">
          <span className={'pill ' + (item.category === 'deep' ? 'accent' : '')}>
            {guide.categoryLabel}
          </span>
          <span
            className={'pill ' + (item.tracking === 'auto' ? 'good' : 'warn')}
          >
            {item.tracking === 'auto' ? 'Tự động cập nhật' : 'Tự tick thủ công'}
          </span>
          <span className="pill">~{item.minutes} phút</span>
        </div>

        <div className="guideBlock">
          <b>Mục này là gì?</b>
          <p>{guide.whatIsIt}</p>
        </div>

        <div className="guideBlock">
          <b>Vì sao giúp tăng Elo?</b>
          <p>{guide.whyItHelps}</p>
        </div>

        <div className="guideBlock">
          <b>Các bước thực hiện</b>
          <ol className="stepList">
            {guide.steps.map((s, i) => (
              <li key={i}>
                <span className="stepNum">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="readingCallout warnCallout">
          <b>Sai lầm cần tránh</b>
          <p>{guide.avoid}</p>
        </div>

        <div className="guideMetaNote">
          <small>
            <b>Cách chấm hoàn thành:</b> {guide.howCompleted}
          </small>
        </div>

        {/* Action buttons: in-app & external */}
        <div className="inline wrap">
          {item.kind === 'game_review' && (
            <button
              type="button"
              className="primary"
              onClick={() => {
                onClose()
                onOpenGameReview()
              }}
            >
              Mở phiếu Hậu kiểm 3 bước <ArrowRight size={17} />
            </button>
          )}
          {item.internalTo && (
            <Link
              className="btn primary"
              to={item.internalTo}
              onClick={onClose}
            >
              {item.internalLabel ?? 'Mở trong ChessNoob'}{' '}
              <ArrowRight size={17} />
            </Link>
          )}
          {extLinks.map((lnk) => (
            <a
              key={lnk.url}
              className="btn"
              href={lnk.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {lnk.label} <ExternalLink size={15} />
            </a>
          ))}
        </div>

        {/* Woodpecker cycle box */}
        {item.kind === 'woodpecker' && (
          <div className="panel stack woodBox">
            <div className="row">
              <b>Chu kỳ Woodpecker #{p.woodpecker.cycle}</b>
              <small>
                {p.woodpecker.solvedInCycle}/{p.woodpecker.totalPuzzles} thế
              </small>
            </div>
            <div className="meter">
              <div
                style={{
                  width:
                    Math.min(
                      100,
                      Math.round(
                        (100 * p.woodpecker.solvedInCycle) /
                          Math.max(1, p.woodpecker.totalPuzzles),
                      ),
                    ) + '%',
                }}
              />
            </div>
            {p.woodpecker.solvedInCycle >= p.woodpecker.totalPuzzles && (
              <button
                type="button"
                className="btn"
                onClick={advanceWoodpeckerCycle}
              >
                <Sparkles size={16} /> Chốt Chu kỳ #{p.woodpecker.cycle} → Sang
                Chu kỳ #{p.woodpecker.cycle + 1}
              </button>
            )}
          </div>
        )}

        {/* Result Recorder & Manual Tick */}
        {item.kind !== 'game_review' && (
          <div className="panel stack recordBox">
            <div className="row">
              <b>
                {item.kind === 'vision'
                  ? 'Ghi kết quả luyện Tầm nhìn'
                  : 'Đánh dấu hoàn thành & ghi kết quả'}
              </b>
              {item.kind === 'vision' && currentPB !== undefined && (
                <span className="pill accent">
                  <Award size={13} /> Kỷ lục: {currentPB}/30s
                </span>
              )}
            </div>

            {prompt && (
              <div className="recordGrid">
                <label className="stack field">
                  <small>{prompt.scoreLabel}</small>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    placeholder={prompt.scorePlaceholder}
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                  />
                </label>
                <div className="stack field">
                  <small>Trong bao lâu?</small>
                  <div className="inline durGroup">
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      value={durationVal}
                      onChange={(e) => setDurationVal(e.target.value)}
                    />
                    <select
                      value={unit}
                      onChange={(e) =>
                        setUnit(e.target.value as 'sec' | 'min')
                      }
                    >
                      <option value="sec">giây</option>
                      <option value="min">phút</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {item.kind === 'vision' && (
              <small className="visionBench">
                Mốc chuẩn 30 giây: &lt;15 Mới quen · 15–24 Ổn định · 25–34 Nhanh
                · 35+ Rất sắc.
              </small>
            )}

            <input
              placeholder="Ghi chú nhanh (không bắt buộc, VD: góc nhìn Đen còn chậm...)"
              value={note}
              maxLength={120}
              onChange={(e) => setNote(e.target.value)}
            />

            <div className="row wrap">
              <button
                type="button"
                className="primary grow"
                onClick={() => saveCompletion(true)}
              >
                <CheckCircle2 size={17} />{' '}
                {item.done ? 'Cập nhật kết quả' : 'Lưu & Tick hoàn thành'}
              </button>
              {item.done && item.log?.mode === 'manual' && (
                <button
                  type="button"
                  className="bare"
                  onClick={() => saveCompletion(false)}
                >
                  <RotateCcw size={15} /> Bỏ tick
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </Pop>
  )
}

/** 2. Guided 3-step Post-Game Loss Review Modal */
export function GameReviewModal({
  game,
  dateStr,
  onClose,
}: {
  game?: SyncedGame
  dateStr: string
  onClose: () => void
}) {
  const [opponent, setOpponent] = useState(game?.opponent ?? '')
  const [timeControl, setTimeControl] = useState(game?.timeControl ?? '15+10')
  const [opening, setOpening] = useState(game?.opening ?? '')
  const [selfChecked, setSelfChecked] = useState(false)
  const [engineChecked, setEngineChecked] = useState(false)
  const [tags, setTags] = useState<string[]>([])
  const [lesson, setLesson] = useState('')
  const [savedPrescription, setSavedPrescription] = useState<
    typeof REVIEW_ERROR_TAGS
  >([])

  function toggleTag(tag: string) {
    setTags((prev) =>
      prev.includes(tag)
        ? prev.filter((x) => x !== tag)
        : [...prev.slice(-1), tag],
    )
  }

  async function saveReview() {
    if (!tags.length) return
    const revId = crypto.randomUUID()
    const gId = game?.id ?? 'manual:' + revId
    await edit((d) => {
      d.gameReviews.unshift({
        id: revId,
        gameId: gId,
        date: dateStr,
        platform: game?.platform ?? 'manual',
        opponent: opponent.trim() || 'Đối thủ',
        timeControl: timeControl.trim() || '15+10',
        result: game?.result ?? 'loss',
        url: game?.url,
        opening: opening.trim() || undefined,
        selfChecked,
        engineChecked,
        tags,
        lesson: lesson.trim(),
      })
      for (const tag of tags) {
        d.mistakes.push({ id: `rev:${revId}:${tag}`, day: dateStr, tag })
      }
      if (!d.planLogs[dateStr]) d.planLogs[dateStr] = {}
      d.planLogs[dateStr].game_review = {
        done: true,
        mode: 'manual',
        completedAt: Date.now(),
        note: lesson.trim() || tags.join(', '),
      }
    })
    setSavedPrescription(
      tags
        .map((t) => REVIEW_ERROR_TAGS.find((x) => x.tag === t)!)
        .filter(Boolean),
    )
  }

  return (
    <Pop title="Hậu kiểm ván đấu (3 bước · 5 phút)" close={onClose}>
      {savedPrescription.length > 0 ? (
        <div className="stack">
          <div className="panel stack goodCallout">
            <div className="inline">
              <CheckCircle2 size={20} />
              <b>Đã lưu vào Sổ Lỗi & tick xong mục Hậu kiểm!</b>
            </div>
            <small>
              Dưới đây là hướng dẫn cải thiện trực tiếp cho chính sai lầm trong
              ván vừa rồi:
            </small>
          </div>
          {savedPrescription.map((spec) => (
            <div key={spec.tag} className="panel stack">
              <b>Lỗi: {spec.tag}</b>
              <p>
                <b>Quy tắc cho ván sau:</b> {spec.nextGameRule}
              </p>
              <div className="inline wrap">
                <Link
                  className="btn primary"
                  to={`/track/${spec.trackId}?unit=${spec.unitId}`}
                  onClick={onClose}
                >
                  Học bài vá lỗi trên ChessNoob <ArrowRight size={16} />
                </Link>
                <a
                  className="btn"
                  href={spec.lichessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {spec.lichessLabel} <ExternalLink size={15} />
                </a>
              </div>
            </div>
          ))}
          <button type="button" className="btn" onClick={onClose}>
            Quay về Cuốn sổ Kế hoạch
          </button>
        </div>
      ) : (
        <div className="stack">
          {game ? (
            <div className="panel stack gameBanner">
              <div className="row">
                <b>
                  {game.side === 'white' ? 'Cầm Trắng' : 'Cầm Đen'} vs @
                  {game.opponent}
                </b>
                <span className="pill">
                  {game.timeControl} · {game.movesCount} nước
                </span>
              </div>
              {game.opening && <small>Khai cuộc: {game.opening}</small>}
              {game.clockFlag === 'too_fast' && (
                <div className="syncHint warn">
                  <AlertTriangle size={15} /> Ván này bạn thua khi còn dư{' '}
                  {game.remainingPct}% giờ — hãy xem lại các nước đi vội!
                </div>
              )}
              {game.clockFlag === 'time_trouble' && (
                <div className="syncHint warn">
                  <AlertTriangle size={15} /> Ván này bạn bị cháy giờ sớm trước
                  nước 25.
                </div>
              )}
              <a
                className="btn"
                href={game.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Mở ván này trên{' '}
                {game.platform === 'lichess' ? 'Lichess' : 'Chess.com'}{' '}
                <ExternalLink size={15} />
              </a>
            </div>
          ) : (
            <div className="twoCols">
              <label className="stack field">
                <small>Đối thủ / Ván đấu</small>
                <input
                  placeholder="VD: Ván Rapid tối nay"
                  value={opponent}
                  onChange={(e) => setOpponent(e.target.value)}
                />
              </label>
              <label className="stack field">
                <small>Thể thức giờ</small>
                <input
                  placeholder="15+10"
                  value={timeControl}
                  onChange={(e) => setTimeControl(e.target.value)}
                />
              </label>
              <label className="stack field span2">
                <small>Khai cuộc (tùy chọn)</small>
                <input
                  placeholder="VD: Sicilian, Queen's Gambit..."
                  value={opening}
                  onChange={(e) => setOpening(e.target.value)}
                />
              </label>
            </div>
          )}

          <div className="stack reviewSteps">
            <label className="row checkCard">
              <input
                type="checkbox"
                checked={selfChecked}
                onChange={(e) => setSelfChecked(e.target.checked)}
              />
              <div className="grow">
                <b>Bước 1 — Tự xem lại không bật máy (2–3 phút)</b>
                <small>
                  Tìm 2 thời điểm bạn thấy khó nghĩ nhất và tự đề xuất 1 nước đi
                  khác trước khi xem đáp án máy.
                </small>
              </div>
            </label>
            <label className="row checkCard">
              <input
                type="checkbox"
                checked={engineChecked}
                onChange={(e) => setEngineChecked(e.target.checked)}
              />
              <div className="grow">
                <b>Bước 2 — Bật Engine soi đúng 1 bước ngoặt lớn nhất</b>
                <small>
                  Bỏ qua các biến chênh lệch nhỏ. Chỉ xem nước đầu tiên rời sách
                  khai cuộc và sai lầm làm lật kèo.
                </small>
              </div>
            </label>
          </div>

          <div className="stack field">
            <b>Bước 3 — Chọn 1–2 nguyên nhân chính khiến bạn vấp:</b>
            <div className="tagChoices">
              {REVIEW_ERROR_TAGS.map((spec) => {
                const picked = tags.includes(spec.tag)
                return (
                  <button
                    type="button"
                    key={spec.tag}
                    className="tagChoiceBtn"
                    aria-pressed={picked}
                    onClick={() => toggleTag(spec.tag)}
                  >
                    <div className="grow">
                      <b>{spec.tag}</b>
                      <small>{spec.shortHint}</small>
                    </div>
                    {picked && <Check size={16} />}
                  </button>
                )
              })}
            </div>
          </div>

          <label className="stack field">
            <b>1 câu bài học bỏ túi cho ván sau (tùy chọn)</b>
            <input
              placeholder="VD: Đừng đẩy f6 khi cánh vua chưa nhập thành..."
              value={lesson}
              maxLength={140}
              onChange={(e) => setLesson(e.target.value)}
            />
          </label>

          <button
            type="button"
            className="primary"
            disabled={!tags.length}
            onClick={saveReview}
          >
            Lưu Hậu kiểm & Xem gợi ý cải thiện
          </button>
        </div>
      )}
    </Pop>
  )
}

/** 3. Elo History Chart & Manual Quick-Update Modal */
export function EloChartModal({
  p,
  onClose,
}: {
  p: Progress
  onClose: () => void
}) {
  const summary = getEloSummary(p)
  const [activeSrc, setActiveSrc] = useState<EloSourceKey>(summary.source)
  const [quickElo, setQuickElo] = useState(
    summary.current ? String(summary.current) : '',
  )
  const points = p.elo.snapshots.filter((s) => s.source === activeSrc)
  const base = p.elo.baselineBySource[activeSrc]
  const cur = p.elo.currentBySource[activeSrc]
  const delta = base && cur ? cur.rating - base.rating : 0

  // SVG polyline geometry
  const W = 420
  const H = 160
  const padX = 28
  const padY = 22
  const ratings = points.map((x) => x.rating)
  const minR = ratings.length ? Math.min(...ratings) - 15 : 1000
  const maxR = ratings.length ? Math.max(...ratings) + 15 : 1500
  const span = Math.max(30, maxR - minR)
  const coords = points.map((pt, i) => {
    const x =
      points.length === 1
        ? W / 2
        : padX + (i / (points.length - 1)) * (W - padX * 2)
    const y = H - padY - ((pt.rating - minR) / span) * (H - padY * 2)
    return { x, y, ...pt }
  })
  const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ')

  async function saveManualRating() {
    const num = Number(quickElo)
    if (!Number.isFinite(num) || num < 200 || num > 3500) return
    await edit((d) => {
      applyRatingsToProgress(d, { [activeSrc]: Math.round(num) }, day())
      d.accounts.primarySource = activeSrc
    })
  }

  async function setAsPrimary(src: EloSourceKey) {
    setActiveSrc(src)
    await edit((d) => {
      d.accounts.primarySource = src
    })
  }

  return (
    <Pop title="Tiến độ Elo từ khi học với ChessNoob" close={onClose}>
      <div className="stack">
        {summary.allSources.length > 1 && (
          <div className="chipGrid">
            {summary.allSources.map((s) => (
              <button
                type="button"
                key={s.source}
                className="chipBtn"
                aria-pressed={activeSrc === s.source}
                onClick={() => setAsPrimary(s.source)}
              >
                {s.label}: <b>{s.current}</b> (
                {s.delta >= 0 ? '+' + s.delta : s.delta})
              </button>
            ))}
          </div>
        )}

        <div className="panel stack">
          <div className="row">
            <div>
              <small>{ELO_SOURCE_LABELS[activeSrc]}</small>
              <h2 className="eloBig">
                {cur ? cur.rating : '—'}{' '}
                {base && cur && (
                  <span
                    className={
                      'eloDelta ' +
                      (delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat')
                    }
                  >
                    {delta >= 0 ? '+' + delta : delta} Elo
                  </span>
                )}
              </h2>
            </div>
            {base && (
              <div style={{ textAlign: 'right' }}>
                <small>Mốc khởi điểm</small>
                <b>
                  {base.rating} · {base.date}
                </b>
              </div>
            )}
          </div>

          {coords.length >= 2 ? (
            <svg
              className="trendSvg"
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label="Biểu đồ đường tiến độ Elo"
            >
              <line
                x1={padX}
                y1={H - padY}
                x2={W - padX}
                y2={H - padY}
                stroke="var(--border)"
              />
              <polyline
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polyline}
              />
              {coords.map((c, idx) => (
                <g key={idx}>
                  <circle cx={c.x} cy={c.y} r="4.5" fill="var(--signal)" />
                  {(idx === 0 || idx === coords.length - 1) && (
                    <text
                      x={c.x}
                      y={c.y - 9}
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--ink)"
                      fontWeight="700"
                    >
                      {c.rating}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          ) : (
            <small>
              Biểu đồ sẽ tự vẽ đường cong khi bạn đồng bộ hoặc cập nhật Elo qua
              nhiều ngày khác nhau.
            </small>
          )}
        </div>

        <div className="panel stack">
          <b>Cập nhật nhanh Elo thủ công (khi offline hoặc không đồng bộ)</b>
          <div className="inline">
            <input
              type="number"
              inputMode="numeric"
              min={200}
              max={3500}
              placeholder="Nhập Elo hiện tại"
              value={quickElo}
              onChange={(e) => setQuickElo(e.target.value)}
            />
            <button
              type="button"
              className="primary"
              onClick={saveManualRating}
            >
              Lưu Elo
            </button>
          </div>
        </div>

        <div className="readingCallout">
          <b>{CONCEPT_GUIDES.elo_counter.title}</b>
          {CONCEPT_GUIDES.elo_counter.body.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    </Pop>
  )
}

/** 4. Vision Progress & Level Switcher Modal */
export function VisionProgressModal({
  p,
  onClose,
}: {
  p: Progress
  onClose: () => void
}) {
  const logs = p.visionLogs.slice(-14)
  async function setLevel(lvl: 1 | 2 | 3) {
    await edit((d) => {
      d.plan.visionLevel = lvl
    })
  }
  return (
    <Pop title="Lịch sử luyện Tầm nhìn bàn cờ" close={onClose}>
      <div className="stack">
        <div className="readingCallout">
          <b>{CONCEPT_GUIDES.vision_levels.title}</b>
          {CONCEPT_GUIDES.vision_levels.body.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        <div className="stack field">
          <b>Chọn cấp độ Tầm nhìn hiện tại trong kế hoạch:</b>
          <div className="tabs split">
            {([1, 2, 3] as const).map((lvl) => (
              <button
                type="button"
                key={lvl}
                className={p.plan.visionLevel === lvl ? 'active' : ''}
                onClick={() => setLevel(lvl)}
              >
                Cấp {lvl}
              </button>
            ))}
          </div>
        </div>

        {logs.length > 0 ? (
          <div className="stack">
            <b>{logs.length} lần ghi nhận gần nhất</b>
            {logs
              .slice()
              .reverse()
              .map((v) => {
                const per30 = Math.round(
                  (v.score * 30) / Math.max(5, v.durationSec),
                )
                return (
                  <div key={v.id} className="row visionRow">
                    <div>
                      <b>
                        {v.score} điểm /{' '}
                        {v.durationSec >= 60 && v.durationSec % 60 === 0
                          ? v.durationSec / 60 + ' phút'
                          : v.durationSec + ' giây'}
                      </b>
                      <small>
                        {v.date} · Cấp {v.level}
                        {v.note ? ' · ' + v.note : ''}
                      </small>
                    </div>
                    {v.level === 1 && (
                      <span className="pill accent">~{per30}/30s</span>
                    )}
                  </div>
                )
              })}
          </div>
        ) : (
          <small>
            Chưa có bản ghi nào. Khi tick mục Luyện tầm nhìn trong Checklist,
            hãy nhập điểm & thời gian để bắt đầu vẽ lịch sử nhé!
          </small>
        )}
      </div>
    </Pop>
  )
}

/** 5. Focus Area Explainer & Switcher Modal */
export function FocusAreaModal({
  p,
  onClose,
}: {
  p: Progress
  onClose: () => void
}) {
  const current = FOCUS_AREAS[p.plan.focusArea] ?? FOCUS_AREAS.safety

  async function chooseFocus(id: FocusAreaId) {
    await edit((d) => {
      d.plan.focusArea = id
      d.plan.focusStartedAt = day()
    })
    onClose()
  }

  return (
    <Pop title="Trọng tâm chu kỳ hiện tại" close={onClose}>
      <div className="stack">
        <div className="panel stack">
          <div className="inline">
            <Target size={18} color="var(--signal)" />
            <b>{current.name}</b>
          </div>
          <p>{current.whyPick}</p>
          <ol className="stepList">
            {current.whatToDo.map((s, i) => (
              <li key={i}>
                <span className="stepNum">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <div className="inline wrap">
            <Link
              className="btn primary"
              to={'/track/' + current.trackId}
              onClick={onClose}
            >
              Mở học phần trên ChessNoob <ArrowRight size={16} />
            </Link>
            <a
              className="btn"
              href={current.lichessUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {current.lichessLabel} <ExternalLink size={15} />
            </a>
          </div>
        </div>

        <div className="stack field">
          <b>Đổi sang Trọng tâm khác (nên giữ ổn định 2–3 tuần mỗi mảng):</b>
          <div className="focusGrid">
            {(Object.keys(FOCUS_AREAS) as FocusAreaId[]).map((fid) => {
              const f = FOCUS_AREAS[fid]
              const active = p.plan.focusArea === fid
              return (
                <button
                  type="button"
                  key={fid}
                  className="focusChoice"
                  aria-pressed={active}
                  onClick={() => chooseFocus(fid)}
                >
                  <div className="grow">
                    <b>{f.name}</b>
                    <small>{f.shortDesc}</small>
                  </div>
                  {active && <Check size={16} />}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </Pop>
  )
}

/** 6. Plain-Vietnamese Concept Explanation Modal */
export function ConceptModal({
  conceptKey,
  onClose,
}: {
  conceptKey: keyof typeof CONCEPT_GUIDES
  onClose: () => void
}) {
  const c = CONCEPT_GUIDES[conceptKey]
  return (
    <Pop title={c.title} close={onClose}>
      <div className="stack">
        {c.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
        <button type="button" className="primary" onClick={onClose}>
          Đã hiểu
        </button>
      </div>
    </Pop>
  )
}
