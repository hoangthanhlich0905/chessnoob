import { Help } from '../welcome/Help'
import { useState, useEffect, useMemo } from 'react'
import { OpeningLearnView } from './OpeningLearnView'
import { Board } from '@shared/components/ChessBoard'
import { useP } from '@shared/ui'
import {
  feedback,
  initial,
  branchStart,
  describeBranch,
} from '@engine/opening-drill.engine'
import { play, arrow, pieceNames } from '@engine/chess-core'
import { edit } from '@engine/storage.db'
import { best, stop } from '@engine/stockfish.service'
import { inferOpeningVisuals } from '@content/openings/visuals'
import { Chess } from 'chess.js'
import type { OpeningVariation, OpeningVisual } from '@models/opening.types'
import type { ArrowShape } from '@models/chess.types'
import {
  Lightbulb,
  RotateCcw,
  FastForward,
  GitBranch,
  Play,
  SkipForward,
} from 'lucide-react'

type BranchAnimPhase = 'old' | 'rewind' | 'pre' | 'new' | null

function lastMoveFrom(
  startFen: string | undefined,
  sans: string[],
): [string, string] | undefined {
  if (!sans.length) return undefined
  try {
    const c = new Chess(startFen)
    let last: { from: string; to: string } | undefined
    for (const san of sans) last = c.move(san)
    return last ? [last.from, last.to] : undefined
  } catch {
    return undefined
  }
}

function demoVisuals(baseFen: string, demo: string[]): OpeningVisual[] {
  if (!demo.length) return []
  try {
    const prev = play(demo.slice(0, -1), baseFen)
    const before = new Chess(prev.fen())
    const after = new Chess(prev.fen())
    const move = after.move(demo.at(-1)!)
    return inferOpeningVisuals(before, after, move, '')
  } catch {
    return []
  }
}

export function Drill({
  v,
  peers = [],
  drill,
  setDrill,
  complete,
  full = false,
}: {
  v: OpeningVariation
  peers?: OpeningVariation[]
  drill: boolean
  setDrill: (d: boolean) => void
  complete: (clean: boolean) => void
  full?: boolean
}) {
  const p = useP()
  const baseStart = initial(v)
  const smartStart = useMemo(() => branchStart(v, peers), [v.id, peers.length])
  const branch = useMemo(() => describeBranch(v, peers), [v.id, peers.length])
  const canSkip = smartStart > baseStart
  const [fromBranch, setFromBranch] = useState(canSkip)
  const startAt = fromBranch && canSkip ? smartStart : baseStart

  const [i, go] = useState(startAt),
    [hint, h] = useState(0),
    [bad, fail] = useState(false),
    [wrong, set] = useState(''),
    [demo, run] = useState<string[]>([]),
    [busy, wait] = useState(false),
    [msg, notify] = useState(''),
    [showVisuals, setShowVisuals] = useState(true),
    [activeVisual, setActiveVisual] = useState<number | null>(null),
    [branchAnim, setBranchAnim] = useState<BranchAnimPhase>(() =>
      branch && !drill && !p.settings.lowMotion
        ? branch.altMove
          ? 'old'
          : 'pre'
        : null,
    )

  const moves = v.moves,
    step = moves[i],
    n = p.settings.depth
  const end =
    !full && drill && n ? Math.min(startAt + n * 2, moves.length) : moves.length
  const prefixSans = moves.slice(0, i).map((m) => m.san)
  const base = play(prefixSans, v.startFen).fen(),
    playFen = play(demo, base).fen(),
    playLastMove = lastMoveFrom(v.startFen, [...prefixSans, ...demo]),
    reaction = wrong ? feedback(step, wrong) : undefined

  useEffect(() => () => stop(), [])
  useEffect(() => {
    setActiveVisual(null)
  }, [i, drill, v.id])

  // Dừng hiệu ứng tua nhánh nếu chuyển sang Luyện thuộc
  useEffect(() => {
    if (drill && branchAnim) setBranchAnim(null)
  }, [drill, branchAnim])

  // Timeline diễn hoạt: Biến trước -> Tua ngược quân về ô cũ -> Đi biến mới -> Bàn giao
  useEffect(() => {
    if (!branchAnim || !branch) return
    const next: Record<Exclude<BranchAnimPhase, null>, [BranchAnimPhase, number]> =
      {
        old: ['rewind', 880],
        rewind: ['new', 620],
        pre: ['new', 480],
        new: [null, 1500],
      }
    const [targetPhase, delay] = next[branchAnim]
    const timer = window.setTimeout(() => setBranchAnim(targetPhase), delay)
    return () => window.clearTimeout(timer)
  }, [branchAnim, branch])

  function replayBranch() {
    if (!branch || busy) return
    set('')
    notify('')
    h(0)
    setActiveVisual(null)
    go(startAt)
    if (drill) setDrill(false)
    setBranchAnim(branch.altMove ? 'old' : 'pre')
  }

  const moverName = branch?.mover === 'white' ? 'Trắng' : 'Đen'
  const mySideName = v.side === 'white' ? 'Trắng' : 'Đen'

  // Tính thế cờ, mũi tên, ký hiệu và phụ đề trực tiếp trên bàn cờ trong lúc diễn hoạt tua nhánh
  const animView = useMemo(() => {
    if (!branchAnim || !branch) return null
    const { commonSans, altMove, divMove, replyMove } = branch
    if (branchAnim === 'old' && altMove) {
      const sans = [...commonSans, altMove.san]
      return {
        fen: play(sans, v.startFen).fen(),
        lastMove: [altMove.from, altMove.to] as [string, string],
        marks: [[altMove.from, altMove.to, 'yellow']] as ArrowShape[],
        visuals: [
          {
            kind: 'plan' as const,
            to: altMove.to,
            badge: '1' as const,
            label: `Biến trước: ${altMove.notation}`,
          },
        ],
        stageTag: `Biến trước · ${branch.refTitle}`,
        headline: `${moverName} đi ${altMove.pieceName} vào ${altMove.to} (${altMove.notation})`,
        detail: `Đang so sánh từ biến trước, chuẩn bị tua ngược về nước ${branch.moveNo}...`,
      }
    }
    if (branchAnim === 'rewind' && altMove) {
      return {
        fen: play(commonSans, v.startFen).fen(),
        lastMove: [altMove.to, altMove.from] as [string, string],
        marks: [[altMove.to, altMove.from, 'yellow']] as ArrowShape[],
        visuals: [
          {
            kind: 'plan' as const,
            to: altMove.from,
            badge: '1' as const,
            label: `Tua ${altMove.pieceName} về ${altMove.from}`,
          },
        ],
        stageTag: `Tua ngược · Nước ${branch.moveNo}`,
        headline: `Tua ${altMove.pieceName} từ ${altMove.to} về lại ${altMove.from}`,
        detail: `Quay lại thế cờ chung trước khi rẽ sang biến khác...`,
      }
    }
    if (branchAnim === 'pre') {
      return {
        fen: play(commonSans, v.startFen).fen(),
        lastMove: lastMoveFrom(v.startFen, commonSans),
        marks: [
          [
            divMove.from,
            divMove.to,
            branch.by === 'opponent' ? 'blue' : 'green',
          ],
        ] as ArrowShape[],
        visuals: [],
        stageTag: `Tiếp từ · ${branch.refTitle}`,
        headline: `Từ thế cờ ${branch.refTitle}, đi tiếp nước ${branch.moveNo}`,
        detail: `Xem nước nối tiếp trên bàn cờ...`,
      }
    }
    // branchAnim === 'new'
    const newSans = [...commonSans, divMove.san]
    return {
      fen: play(newSans, v.startFen).fen(),
      lastMove: [divMove.from, divMove.to] as [string, string],
      marks: [
        [
          divMove.from,
          divMove.to,
          branch.by === 'opponent' ? 'blue' : 'green',
        ],
      ] as ArrowShape[],
      visuals: [
        {
          kind: branch.by === 'opponent' ? ('threat' as const) : ('control' as const),
          to: divMove.to,
          badge: '!' as const,
          label: `${divMove.pieceName} ${divMove.to}`,
        },
      ],
      stageTag: `Biến mới · Nước ${branch.moveNo}`,
      headline:
        branch.by === 'opponent'
          ? `Trong trường hợp ${moverName} đi ${divMove.pieceName} vào ${divMove.to} (${divMove.notation})`
          : `Trong trường hợp này, ${moverName} chuyển sang ${divMove.pieceName} ${divMove.to} (${divMove.notation})`,
      detail: altMove
        ? `Thay vì ${altMove.pieceName} ${altMove.to} (${altMove.notation})${
            replyMove
              ? ` → ${mySideName} đáp ${replyMove.pieceName} ${replyMove.to} (${replyMove.notation}).`
              : '.'
          }`
        : replyMove
          ? `Tiếp từ ${branch.refTitle} → ${mySideName} đáp ${replyMove.pieceName} ${replyMove.to} (${replyMove.notation}).`
          : `Tiếp nối từ ${branch.refTitle}.`,
    }
  }, [branchAnim, branch, v.startFen, moverName, mySideName])

  const fen = animView ? animView.fen : playFen
  const lastMove = animView ? animView.lastMove : playLastMove
  const mark: ArrowShape[] = animView
    ? animView.marks
    : demo.length
      ? [
          arrow(
            play(demo.slice(0, -1), base).fen(),
            demo.at(-1)!,
            wrong ? 'red' : 'green',
          ),
        ]
      : !drill || hint >= 3
        ? [arrow(base, step.san)]
        : hint >= 2
          ? [[arrow(base, step.san)[0], '', 'blue']]
          : []
  const visuals: OpeningVisual[] = animView
    ? animView.visuals
    : demo.length
      ? demoVisuals(base, demo)
      : (!drill && showVisuals) || (drill && hint >= 3)
        ? (step.visuals ?? [])
        : []

  async function answer(san: string) {
    set(san)
    notify('')
    h(0)
    setActiveVisual(null)
    const r = feedback(step, san)
    if (r.kind === 'good') {
      set('')
      wait(true)
      run([san])
      await new Promise((res) => setTimeout(res, 320))
      if (i + 2 >= end) {
        if (i + 1 < end) {
          run([san, moves[i + 1].san])
          await new Promise((res) => setTimeout(res, 480))
        }
        if (drill) {
          wait(false)
          complete(!bad)
        } else {
          run([])
          wait(false)
          go(startAt)
          setDrill(true)
        }
      } else {
        run([])
        wait(false)
        go(i + 2)
      }
    } else if (r.kind === 'bad') {
      fail(true)
      if (drill)
        edit((d) => {
          d.combo = 0
        })
      run([san])
      wait(true)
      if (drill && r.line) {
        await replay(san, r.line)
        return
      }
      await new Promise((res) => setTimeout(res, 480))
      run([])
      wait(false)
    }
  }
  async function replay(san: string, line?: string[]) {
    wait(true)
    run([san])
    notify('')
    try {
      const seq = line ?? [(await best(play([san], base).fen())).san]
      for (let k = 0; k < seq.length; k++) {
        await new Promise((res) => setTimeout(res, 680))
        run([san, ...seq.slice(0, k + 1)])
      }
      notify('Phản đòn: ' + seq.join(' '))
      await new Promise((res) => setTimeout(res, 920))
    } catch {
      notify('Không tìm được phản đòn. Kiểm tra máy cờ trong Cài đặt.')
    } finally {
      wait(false)
      run([])
    }
  }
  const expected = new Chess(base).move(step.san)
  const branchMoveNo = Math.floor(smartStart / 2) + 1
  const locked = busy || !!branchAnim
  return (
    <div className="arena">
      <Board
        fen={fen}
        side={v.side}
        lastMove={lastMove}
        move={locked ? undefined : answer}
        marks={mark}
        visuals={visuals}
        activeVisual={!drill && !demo.length && !branchAnim ? activeVisual : null}
      />
      <div className="panel stack moveGuide">
        <div className="tabs split">
          {['Học từng nước', 'Luyện thuộc'].map((s, j) => (
            <button
              key={s}
              disabled={busy}
              className={drill === !!j ? 'active' : ''}
              onClick={() => {
                setBranchAnim(null)
                set('')
                go(startAt)
                setDrill(!!j)
                fail(false)
                h(0)
              }}
            >
              {s}
            </button>
          ))}
        </div>
        {branch && (
          <div
            className={
              'branchContext' + (animView ? ' playing phase-' + branchAnim : '')
            }
            aria-live="polite"
          >
            <div className="branchContextTop">
              <div className="branchContextHead">
                <GitBranch size={15} />
                <b>
                  {animView
                    ? animView.stageTag
                    : branch.by === 'opponent'
                      ? `Trong trường hợp ${moverName} đi ${branch.divMove.pieceName} ${branch.divMove.to} (${branch.moveNotation})`
                      : drill
                        ? `Phương án · ${v.title}`
                        : `Phương án khác · ${moverName} đi ${branch.divMove.pieceName} ${branch.divMove.to} (${branch.moveNotation})`}
                </b>
              </div>
              {animView ? (
                <button
                  type="button"
                  className="bare branchReplayBtn"
                  onClick={() => setBranchAnim(null)}
                >
                  <SkipForward size={13} />
                  Bỏ qua
                </button>
              ) : (
                !drill && (
                  <button
                    type="button"
                    className="bare branchReplayBtn"
                    disabled={busy}
                    onClick={replayBranch}
                  >
                    <Play size={12} />
                    Tua lại
                  </button>
                )
              )}
            </div>
            {animView ? (
              <>
                <p className="branchCaptionMain">{animView.headline}</p>
                <small>{animView.detail}</small>
                {branch.altMove && (
                  <div className="branchSteps" aria-hidden="true">
                    <span className={branchAnim === 'old' ? 'on' : 'done'}>
                      1. Biến trước
                    </span>
                    <span
                      className={
                        branchAnim === 'rewind'
                          ? 'on'
                          : branchAnim === 'new'
                            ? 'done'
                            : ''
                      }
                    >
                      2. Tua ngược
                    </span>
                    <span className={branchAnim === 'new' ? 'on' : ''}>
                      3. Biến mới
                    </span>
                  </div>
                )}
              </>
            ) : (
              <small>
                {branch.by === 'opponent' ? (
                  <>
                    {branch.altMove ? (
                      <>
                        Thay vì {branch.altMove.pieceName} {branch.altMove.to} (
                        <strong>{branch.altMove.notation}</strong> ở{' '}
                        {branch.refTitle})
                      </>
                    ) : (
                      <>
                        Tiếp từ <strong>{branch.refTitle}</strong>
                      </>
                    )}
                    {!drill && branch.replyMove ? (
                      <>
                        {' '}
                        → {mySideName} đáp {branch.replyMove.pieceName}{' '}
                        {branch.replyMove.to} (
                        <strong>{branch.replyMove.notation}</strong>).
                      </>
                    ) : (
                      '.'
                    )}
                  </>
                ) : branch.altMove ? (
                  drill ? (
                    <>
                      Khác <strong>{branch.refTitle}</strong> (thay cho{' '}
                      {branch.altMove.notation}) từ nước {branch.moveNo}.
                    </>
                  ) : (
                    <>
                      Thay vì {branch.altMove.pieceName} {branch.altMove.to} (
                      <strong>{branch.altMove.notation}</strong>) ở{' '}
                      <strong>{branch.refTitle}</strong>.
                    </>
                  )
                ) : (
                  <>
                    Nối tiếp từ <strong>{branch.refTitle}</strong> từ nước{' '}
                    {branch.moveNo}.
                  </>
                )}
              </small>
            )}
          </div>
        )}
        {canSkip && (
          <div className="row branchSwitch">
            <small className="inline">
              <FastForward size={14} />
              {fromBranch
                ? 'Vào thẳng điểm rẽ nhánh (nước ' + branchMoveNo + ')'
                : 'Đang luyện từ nước 1'}
            </small>
            <button
              type="button"
              className="bare branchBtn"
              disabled={busy}
              onClick={() => {
                setBranchAnim(null)
                const nextFast = !fromBranch
                setFromBranch(nextFast)
                set('')
                h(0)
                fail(false)
                go(nextFast ? smartStart : baseStart)
              }}
            >
              {fromBranch ? 'Đánh từ nước 1' : 'Vào thẳng nhánh'}
            </button>
          </div>
        )}
        <div className="row drillMeta">
          <small className="withHelp">
            {mySideName} · Nước {Math.floor(i / 2) + 1}/{Math.ceil(end / 2)}
            <Help topic="drill" />
          </small>
          <span
            className={'drillBadge' + (busy && !wrong ? ' show' : '')}
            aria-live="polite"
          >
            Chính xác!
          </span>
        </div>
        <div className="row">
          <h2>{!drill ? 'Đi ' + step.san : 'Đến lượt bạn'}</h2>
          {!drill && (
            <small className="pieceHint">
              {pieceNames[expected.piece]} {expected.from} → {expected.to}
            </small>
          )}
        </div>
        {!drill && (
          <OpeningLearnView
            step={step}
            busy={locked}
            showVisuals={showVisuals}
            toggleVisuals={() => {
              setShowVisuals((x) => !x)
              setActiveVisual(null)
            }}
            activeVisual={activeVisual}
            setActiveVisual={setActiveVisual}
            trap={(san, line) => {
              setBranchAnim(null)
              set(san)
              replay(san, line)
            }}
          />
        )}
        {drill && (
          <>
            <p>
              {hint === 0
                ? 'Đi đúng biến đã học.'
                : hint === 1
                  ? step.hintText
                  : hint === 2
                    ? 'Chọn quân ' +
                      pieceNames[expected.piece] +
                      ' ở ' +
                      expected.from
                    : 'Đi ' + step.san}
            </p>
            <button disabled={locked || hint === 3} onClick={() => h(hint + 1)}>
              <Lightbulb size={18} />
              Gợi ý {hint}/3
            </button>
          </>
        )}
        {reaction && (
          <div className={'notice ' + reaction.kind}>{reaction.text}</div>
        )}
        {reaction?.kind === 'bad' && (
          <button disabled={locked} onClick={() => replay(wrong, reaction.line)}>
            Xem phản đòn
          </button>
        )}
        {msg && <p>{msg}</p>}
        {!drill && i > 0 && (
          <small>
            Đối thủ vừa đi {moves[i - 1].san} · {moves[i - 1].goal}
          </small>
        )}
        {i > 0 && (
          <div className="history">
            {moves.slice(0, i).map((m, j) => (
              <span key={j}>
                {j % 2 === 0 && <small>{j / 2 + 1}.</small>}
                {m.san}
              </span>
            ))}
          </div>
        )}
        <button
          disabled={busy}
          onClick={() => {
            setBranchAnim(null)
            go(startAt)
            set('')
            h(0)
            fail(false)
          }}
        >
          <RotateCcw size={16} /> Đi lại
        </button>
      </div>
    </div>
  )
}

