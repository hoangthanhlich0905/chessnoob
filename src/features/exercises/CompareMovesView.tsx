import { Board } from '@shared/components/ChessBoard'
import { arrow } from '@engine/chess-core'
export function CompareMovesView({
  prompt,
  fen,
  arrows,
  choose,
}: {
  prompt: string
  fen: string
  arrows: string[]
  choose: (s: string) => void
}) {
  return (
    <div className="arena">
      <Board
        fen={fen}
        marks={arrows.map((v, i) => arrow(fen, v, ['green', 'blue', 'red'][i]))}
      />
      <div className="panel stack">
        <small>So sánh ba ứng viên</small>
        <h2>{prompt}</h2>
        {arrows.map((v, i) => (
          <button key={v} className="option" onClick={() => choose(v)}>
            <span style={{ color: ['#218353', '#376db8', '#c24c38'][i] }}>
              {'ABC'[i]}
            </span>
            {v}
          </button>
        ))}
      </div>
    </div>
  )
}
