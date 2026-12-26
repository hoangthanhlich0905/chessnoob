import { Chessground } from '@lichess-org/chessground'
import type { Key } from '@lichess-org/chessground/types'
import '@lichess-org/chessground/assets/chessground.base.css'
import '@shared/styles/pieces.css'
import { useP } from '@shared/ui'
import { Chess } from 'chess.js'
import { useLayoutEffect, useRef, useState } from 'react'
import { PromotionPicker } from './PromotionPicker'
import { turn } from '@engine/chess-core'
import type { Side, ArrowShape } from '@models/chess.types'
import { read } from '@engine/storage.db'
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
export function Board({
  fen,
  side = turn(fen),
  move,
  marks = [],
  lastMove,
  pick,
  skeleton = false,
  coords = true,
}: {
  fen: string
  side?: Side
  move?: (san: string) => void
  marks?: ArrowShape[]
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
  function apply(from: string, to: string, promotion?: string) {
    const c = new Chess(fen)
    const m = c.move({ from, to, promotion })
    sound()
    latest.current?.(m.san)
    // Chessground clears destinations and flips the turn after every drop.
    // Restore both even when a retry or alternative leaves the FEN unchanged.
    refresh((n) => n + 1)
  }
  useLayoutEffect(() => {
    api.current = Chessground(ref.current!, {
      coordinates: false,
      viewOnly: !!pick,
      animation: { enabled: true, duration: 210 },
      premovable: { enabled: false },
      drawable: {
        enabled: false,
        visible: true,
        brushes: {
          green: { key: 'g', color: '#087864', opacity: 0.96, lineWidth: 8 },
          red: { key: 'r', color: '#b33422', opacity: 0.96, lineWidth: 8 },
          blue: { key: 'b', color: '#144b9a', opacity: 0.96, lineWidth: 8 },
          yellow: { key: 'y', color: '#e39600', opacity: 0.96, lineWidth: 8 },
        },
      },
      draggable: { showGhost: true, autoDistance: false, distance: 3 },
      selectable: { enabled: true },
    })
    return () => {
      api.current?.destroy()
      api.current = null
    }
  }, [])
  useLayoutEffect(() => {
    const c = new Chess(fen, { skipValidation: !!pick }),
      dests = new Map<Key, Key[]>()
    if (move)
      for (const m of c.moves({ verbose: true }))
        dests.set(m.from, [...(dests.get(m.from) ?? []), m.to])
    api.current?.set({
      fen,
      orientation: side,
      turnColor: turn(fen),
      coordinates: false,
      check: !pick && c.inCheck(),
      lastMove: lastMove as Key[] | undefined,
      movable: {
        free: false,
        showDests: settings.showMoves,
        color: move ? turn(fen) : undefined,
        dests,
        events: {
          after: (a, b) => {
            if (
              c.get(a as import('chess.js').Square)?.type === 'p' &&
              /[18]/.test(b)
            ) {
              set([a, b])
              api.current?.set({ fen })
            } else apply(a, b)
          },
        },
      },
    })
    api.current?.setAutoShapes(
      marks.map(([a, b, brush]) => ({
        orig: a as Key,
        dest: (b || undefined) as Key,
        brush: brush || 'green',
      })),
    )
  }, [
    fen,
    side,
    !!move,
    coords,
    revision,
    settings.showMoves,
    lastMove?.[0],
    lastMove?.[1],
    JSON.stringify(marks),
  ])
  return (
    <div
      data-set={settings.set}
      data-shadow={String(settings.shadows)}
      data-coords={coords ? settings.coordinates : 'off'}
      className={'board ' + (skeleton ? 'bones' : '')}
      onClick={(e) => {
        if (pick) {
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
