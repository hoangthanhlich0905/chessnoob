import { useState } from 'react'
import { Board } from '@shared/components/ChessBoard'
import { arrow } from '@engine/chess-core'
import type { Side } from '@models/chess.types'

function shuffleCopy(items: string[]) {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function CompareMovesView({
  prompt,
  fen,
  side,
  arrows,
  choose,
}: {
  prompt: string
  fen: string
  side?: Side
  arrows: string[]
  choose: (s: string) => void
}) {
  const [shown] = useState(() => shuffleCopy(arrows))
  const colors = ['green', 'blue', 'red'] as const
  const tints = ['#218353', '#376db8', '#c24c38'] as const
  return (
    <div className="arena">
      <Board
        fen={fen}
        side={side}
        marks={shown.map((v, i) => arrow(fen, v, colors[i % colors.length]))}
      />
      <div className="panel stack exercise">
        <small>So sánh {shown.length} phương án trên bàn cờ</small>
        <h2>{prompt}</h2>
        {shown.map((v, i) => (
          <button key={v} className="option" onClick={() => choose(v)}>
            <span style={{ color: tints[i % tints.length] }}>
              {'ABC'[i]}
            </span>
            {v}
          </button>
        ))}
      </div>
    </div>
  )
}

