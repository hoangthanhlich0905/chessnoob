import { BookOpen } from 'lucide-react'
import type { Grade } from 'ts-fsrs'
import type { ReactNode } from 'react'
export function FlashcardView({
  front,
  back,
  closed,
  flip,
  finish,
  children,
}: {
  front: string
  back: string
  closed: boolean
  flip: () => void
  finish: (g: Grade) => void
  children?: ReactNode
}) {
  return (
    <div
      key={closed ? 'front' : 'back'}
      className={
        'panel stack narrow result flashcard ' + (closed ? 'isFront' : 'isBack')
      }
    >
      <BookOpen size={36} />
      <h2>{front}</h2>
      {closed ? (
        <button className="primary" onClick={flip}>
          Lật thẻ
        </button>
      ) : (
        <>
          <p>{back}</p>
          {children}
          <h3>Bạn nhớ được đến đâu?</h3>
          <div className="inline wrap">
            {['Học lại', 'Khó', 'Nhớ được', 'Dễ'].map((x, i) => (
              <button
                key={i}
                className={i === 2 ? 'primary' : ''}
                onClick={() => finish((i + 1) as Grade)}
              >
                {x}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
