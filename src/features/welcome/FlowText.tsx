import { Fragment, type CSSProperties } from 'react'

// Reserve the final line breaks from the first frame, including Vietnamese accents.
export function FlowText({
  text,
  delay = 0,
  heading = false,
  pace = 'cinema',
}: {
  text: string
  delay?: number
  heading?: boolean
  pace?: 'cinema' | 'tour' | 'setup'
}) {
  const words = text.split(' ')
  const maxStep = heading
    ? pace === 'tour'
      ? 72
      : 108
    : pace === 'tour'
      ? 38
      : 54
  const maxTotal = heading
    ? pace === 'tour'
      ? 420
      : 680
    : pace === 'tour'
      ? 860
      : 1380
  const interval = Math.min(maxStep, maxTotal / Math.max(1, words.length))
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span
            className={
              (heading ? 'flowTitle' : 'flowWord') +
              (pace === 'tour' ? ' tourFlow' : '')
            }
            style={
              {
                animationDelay: Math.round(delay + interval * i) + 'ms',
                '--wi': i,
              } as CSSProperties
            }
          >
            {word}
          </span>
        </Fragment>
      ))}
    </>
  )
}

