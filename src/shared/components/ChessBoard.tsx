import { Chessground } from '@lichess-org/chessground'
import type { DrawShape } from '@lichess-org/chessground/draw'
import type { Key } from '@lichess-org/chessground/types'
import '@lichess-org/chessground/assets/chessground.base.css'
import '@shared/styles/pieces.css'
import { useP } from '@shared/ui'
import { Chess } from 'chess.js'
import { useLayoutEffect, useRef, useState } from 'react'
import { PromotionPicker } from './PromotionPicker'
import { turn } from '@engine/chess-core'
import type { Side, ArrowShape } from '@models/chess.types'
import type {
  OpeningVisual,
  OpeningVisualBadge,
  OpeningVisualKind,
} from '@models/opening.types'
import { read } from '@engine/storage.db'

const VISUAL_COLORS: Record<OpeningVisualKind, string> = {
  threat: '#cf3325',
  control: '#1b5ec2',
  plan: '#d47f00',
}

const KIND_PRIORITY: Record<OpeningVisualKind, number> = {
  threat: 3,
  control: 2,
  plan: 1,
}

function badgeGlyph(badge: OpeningVisualBadge) {
  switch (badge) {
    case 'x':
      return '<circle cx="80" cy="20" r="7.5" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M80 9v4M80 27v4M69 20h4M87 20h4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'
    case '!':
      return '<path d="M80 11v10.5" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><circle cx="80" cy="27.2" r="2.2" fill="#fff"/>'
    case 'shield':
      return '<path d="M80 10.5l7.5 3v5.4c0 4.8-3.1 8.4-7.5 10.3-4.4-1.9-7.5-5.5-7.5-10.3v-5.4z" fill="none" stroke="#fff" stroke-width="2.3" stroke-linejoin="round"/>'
    case 'star':
      return '<path d="M80 10.5l2.7 5.6 6.2.9-4.5 4.3 1.1 6.1L80 24.5l-5.5 2.9 1.1-6.1-4.5-4.3 6.2-.9z" fill="#fff"/>'
    default:
      return `<text x="80" y="25.5" text-anchor="middle" fill="#fff" font-size="16" font-weight="800" font-family="Manrope, system-ui, sans-serif">${badge}</text>`
  }
}

function buildVisualShapes(
  visuals: OpeningVisual[],
  activeVisual?: number | null,
): DrawShape[] {
  if (!visuals.length) return []
  const shapes: DrawShape[] = []
  const focused =
    activeVisual !== undefined &&
    activeVisual !== null &&
    activeVisual >= 0 &&
    activeVisual < visuals.length

  // 1. Highlight nền ô nằm DƯỚI quân cờ (mỗi ô chỉ tô 1 lần theo mức ưu tiên).
  const squareLayer = new Map<
    string,
    { kind: OpeningVisualKind; dim: boolean }
  >()
  visuals.forEach((v, idx) => {
    const dim = focused && idx !== activeVisual
    const prev = squareLayer.get(v.to)
    if (
      !prev ||
      (prev.dim && !dim) ||
      (prev.dim === dim && KIND_PRIORITY[v.kind] > KIND_PRIORITY[prev.kind])
    ) {
      squareLayer.set(v.to, { kind: v.kind, dim })
    }
  })

  for (const [sq, info] of squareLayer.entries()) {
    const color = VISUAL_COLORS[info.kind]
    const fillOpacity = info.dim ? 0.12 : 0.28
    const strokeOpacity = info.dim ? 0.25 : 0.72
    shapes.push({
      orig: sq as Key,
      below: true,
      customSvg: {
        center: 'orig',
        html: `<rect x="4" y="4" width="92" height="92" rx="11" fill="${color}" fill-opacity="${fillOpacity}" stroke="${color}" stroke-width="5" stroke-opacity="${strokeOpacity}"/>`,
      },
    })
  }

  // 2. Mũi tên ảnh hưởng (tấn công / kiểm soát / tuyến kế hoạch).
  visuals.forEach((v, idx) => {
    if (!v.from || v.from === v.to) return
    const dim = focused && idx !== activeVisual
    shapes.push({
      orig: v.from as Key,
      dest: v.to as Key,
      brush: dim ? v.kind + 'Dim' : v.kind,
    })
  })

  // 3. Ký hiệu huy hiệu góc trên-phải ô mục tiêu (mỗi ô tối đa 1 huy hiệu).
  const badgeLayer = new Map<
    string,
    { kind: OpeningVisualKind; badge: OpeningVisualBadge; dim: boolean }
  >()
  visuals.forEach((v, idx) => {
    if (!v.badge) return
    const dim = focused && idx !== activeVisual
    const prev = badgeLayer.get(v.to)
    if (
      !prev ||
      (prev.dim && !dim) ||
      (prev.dim === dim && KIND_PRIORITY[v.kind] > KIND_PRIORITY[prev.kind])
    ) {
      badgeLayer.set(v.to, { kind: v.kind, badge: v.badge, dim })
    }
  })

  for (const [sq, info] of badgeLayer.entries()) {
    const color = VISUAL_COLORS[info.kind]
    const opacity = info.dim ? 0.32 : 0.98
    shapes.push({
      orig: sq as Key,
      customSvg: {
        center: 'orig',
        html: `<g opacity="${opacity}"><circle cx="80" cy="20" r="16.5" fill="${color}" stroke="#fff" stroke-width="3"/>${badgeGlyph(info.badge)}</g>`,
      },
    })
  }

  return shapes
}

let ctx: AudioContext | undefined
export function sound(ok = true) {
  if (!read().settings.sound || !window.AudioContext) return
  try {
    ctx ??= new AudioContext()
    const o = ctx.createOscillator(),
      g = ctx.createGain()
    o.connect(g).connect(ctx.destination)
    o.type = 'sine'
    o.frequency.value = ok ? 620 : 195
    o.frequency.exponentialRampToValueAtTime(
      ok ? 300 : 90,
      ctx.currentTime + 0.06,
    )
    g.gain.value = 0.09
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1)
    o.start()
    o.stop(ctx.currentTime + 0.11)
  } catch {}
}
function expandFenBoard(fen: string): string {
  return fen
    .split(' ')[0]
    .replace(/\//g, '')
    .replace(/[1-8]/g, (n) => '.'.repeat(Number(n)))
}

function diffSquares(a: string, b: string): number {
  const x = expandFenBoard(a),
    y = expandFenBoard(b)
  if (x.length !== 64 || y.length !== 64) return 64
  let n = 0
  for (let i = 0; i < 64; i++) if (x[i] !== y[i]) n++
  return n
}

const BRUSHES = {
  green: { key: 'g', color: '#087864', opacity: 0.96, lineWidth: 9 },
  red: { key: 'r', color: '#c43222', opacity: 0.96, lineWidth: 8 },
  blue: { key: 'b', color: '#1754ad', opacity: 0.96, lineWidth: 8 },
  yellow: { key: 'y', color: '#d88500', opacity: 0.96, lineWidth: 8 },
  threat: { key: 't', color: '#cf3325', opacity: 0.88, lineWidth: 5.5 },
  control: { key: 'c', color: '#1b5ec2', opacity: 0.86, lineWidth: 5.5 },
  plan: { key: 'p', color: '#d47f00', opacity: 0.88, lineWidth: 5.5 },
  threatDim: {
    key: 'td',
    color: '#cf3325',
    opacity: 0.25,
    lineWidth: 4.5,
  },
  controlDim: {
    key: 'cd',
    color: '#1b5ec2',
    opacity: 0.25,
    lineWidth: 4.5,
  },
  planDim: {
    key: 'pd',
    color: '#d47f00',
    opacity: 0.25,
    lineWidth: 4.5,
  },
}

export function Board({
  fen,
  side = turn(fen),
  move,
  marks = [],
  visuals = [],
  activeVisual = null,
  lastMove,
  pick,
  skeleton = false,
  coords = true,
}: {
  fen: string
  side?: Side
  move?: (san: string) => void
  marks?: ArrowShape[]
  visuals?: OpeningVisual[]
  activeVisual?: number | null
  lastMove?: [string, string]
  pick?: (s: string) => void
  skeleton?: boolean
  coords?: boolean
}) {
  const { settings } = useP()
  const ref = useRef<HTMLDivElement>(null),
    api = useRef<ReturnType<typeof Chessground> | null>(null)
  const [promotion, set] = useState<[string, string]>()
  const [revision, refresh] = useState(0)
  const latest = useRef(move)
  latest.current = move
  const fenRef = useRef(fen)
  fenRef.current = fen
  const prevFen = useRef(fen)
  const prevSide = useRef(side)
  const prevRev = useRef(revision)
  const skipFirstPos = useRef(true)
  const skipFirstShapes = useRef(true)

  function apply(from: string, to: string, promotion?: string) {
    try {
      const c = new Chess(fenRef.current)
      const m = c.move({ from, to, promotion })
      sound()
      latest.current?.(m.san)
    } catch {}
    // Chessground clears destinations and flips the turn after every drop.
    // Restore both even when a retry or alternative leaves the FEN unchanged.
    refresh((n) => n + 1)
  }

  function handleAfter(a: Key, b: Key) {
    try {
      const c = new Chess(fenRef.current)
      if (
        c.get(a as import('chess.js').Square)?.type === 'p' &&
        /[18]/.test(b)
      ) {
        set([a, b])
        api.current?.set({ fen: fenRef.current, animation: { enabled: false } })
        api.current?.set({ animation: { enabled: true, duration: 210 } })
        return
      }
    } catch {}
    apply(a, b)
  }

  function buildPositionConfig(
    fenVal: string,
    sideVal: Side,
    hasMove: boolean,
    isPick: boolean,
    showMoves: boolean,
    lastMoveVal?: [string, string],
  ) {
    const c = new Chess(fenVal, { skipValidation: isPick }),
      dests = new Map<Key, Key[]>()
    if (hasMove)
      for (const m of c.moves({ verbose: true }))
        dests.set(m.from, [...(dests.get(m.from) ?? []), m.to])
    return {
      fen: fenVal,
      orientation: sideVal,
      turnColor: turn(fenVal),
      coordinates: false,
      check: !isPick && c.inCheck(),
      lastMove: lastMoveVal as Key[] | undefined,
      movable: {
        free: false,
        showDests: showMoves,
        color: hasMove ? turn(fenVal) : undefined,
        dests,
        events: { after: handleAfter },
      },
    }
  }

  function buildAllShapes(
    marksVal: ArrowShape[],
    visualsVal: OpeningVisual[],
    activeVal: number | null,
  ): DrawShape[] {
    const primaryShapes: DrawShape[] = marksVal.map(([a, b, brush]) => ({
      orig: a as Key,
      dest: (b || undefined) as Key,
      brush: brush || 'green',
    }))
    const overlayShapes = buildVisualShapes(visualsVal, activeVal)
    return [...overlayShapes, ...primaryShapes]
  }

  useLayoutEffect(() => {
    const el = ref.current!
    const coarse =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches
    const initPos = buildPositionConfig(
      fen,
      side,
      !!move,
      !!pick,
      settings.showMoves,
      lastMove,
    )
    api.current = Chessground(el, {
      ...initPos,
      viewOnly: !!pick,
      blockTouchScroll: true,
      animation: { enabled: true, duration: 210 },
      premovable: { enabled: false },
      drawable: {
        enabled: false,
        visible: true,
        autoShapes: buildAllShapes(marks, visuals, activeVisual),
        brushes: BRUSHES,
      },
      draggable: {
        showGhost: true,
        autoDistance: false,
        distance: coarse ? 12 : 4,
      },
      selectable: { enabled: true },
    })
    prevFen.current = fen
    prevSide.current = side
    prevRev.current = revision
    skipFirstPos.current = true
    skipFirstShapes.current = true

    const clearBounds = () => {
      api.current?.state.dom.bounds.clear()
    }
    const cancelStuckDrag = () => {
      if (api.current?.state.draggable.current) {
        api.current.cancelMove()
      }
    }
    el.addEventListener('touchstart', clearBounds, {
      capture: true,
      passive: true,
    })
    el.addEventListener('mousedown', clearBounds, {
      capture: true,
      passive: true,
    })
    const stage = el.closest('.arena, .routeStage')
    stage?.addEventListener('animationend', clearBounds)
    document.addEventListener('touchcancel', cancelStuckDrag, { passive: true })
    window.addEventListener('blur', cancelStuckDrag)

    return () => {
      el.removeEventListener('touchstart', clearBounds, true)
      el.removeEventListener('mousedown', clearBounds, true)
      stage?.removeEventListener('animationend', clearBounds)
      document.removeEventListener('touchcancel', cancelStuckDrag)
      window.removeEventListener('blur', cancelStuckDrag)
      api.current?.destroy()
      api.current = null
    }
  }, [])

  useLayoutEffect(() => {
    if (!api.current) return
    if (skipFirstPos.current) {
      skipFirstPos.current = false
      return
    }
    const fenChanged = prevFen.current !== fen
    const sideChanged = prevSide.current !== side
    const revChanged = prevRev.current !== revision
    const prevF = prevFen.current
    prevFen.current = fen
    prevSide.current = side
    prevRev.current = revision

    const pos = buildPositionConfig(
      fen,
      side,
      !!move,
      !!pick,
      settings.showMoves,
      lastMove,
    )
    const bigJump = fenChanged && diffSquares(prevF, fen) > 4
    if (bigJump || sideChanged) {
      api.current.set({
        ...pos,
        animation: { enabled: false },
      })
      api.current.set({ animation: { enabled: true, duration: 210 } })
    } else if (fenChanged || revChanged) {
      api.current.set(pos)
    } else {
      const { fen: _omit, ...rest } = pos
      api.current.set(rest)
    }
    if (sideChanged) api.current.state.dom.bounds.clear()
  }, [
    fen,
    side,
    !!move,
    !!pick,
    revision,
    settings.showMoves,
    lastMove?.[0],
    lastMove?.[1],
  ])

  const marksKey = JSON.stringify(marks)
  const visualsKey = JSON.stringify(visuals)
  useLayoutEffect(() => {
    if (!api.current) return
    if (skipFirstShapes.current) {
      skipFirstShapes.current = false
      return
    }
    api.current.setAutoShapes(buildAllShapes(marks, visuals, activeVisual))
  }, [activeVisual, marksKey, visualsKey])

  return (
    <div
      data-set={settings.set}
      data-shadow={String(settings.shadows)}
      data-coords={coords ? settings.coordinates : 'off'}
      className={'board ' + (skeleton ? 'bones' : '')}
      onClick={(e) => {
        if (pick) {
          api.current?.state.dom.bounds.clear()
          const key = api.current?.getKeyAtDomPos([e.clientX, e.clientY])
          if (key) pick(key)
        }
      }}
    >
      {coords && settings.coordinates !== 'off' && (
        <div aria-hidden="true" className="boardLabels">
          <div>
            {(side === 'white' ? '87654321' : '12345678').split('').map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <div>
            {(side === 'white' ? 'abcdefgh' : 'hgfedcba').split('').map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </div>
      )}
      <div ref={ref} data-fen={fen} className="surface" />
      {promotion && (
        <PromotionPicker
          side={turn(fen)}
          choose={(v) => {
            set(undefined)
            apply(...promotion, v)
          }}
        />
      )}
    </div>
  )
}
