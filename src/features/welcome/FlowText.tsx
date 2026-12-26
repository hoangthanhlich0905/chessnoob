import { Fragment } from 'react'

// Reserve the final line breaks from the first frame, including Vietnamese accents.
export function FlowText({
  text,
  delay = 0,
  heading = false,
}: {
  text: string
  delay?: number
  heading?: boolean
}) {
  const words = text.split(' ')
  const interval = Math.min(
    heading ? 92 : 43,
    (heading ? 480 : 990) / words.length,
  )
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span
            className={heading ? 'flowTitle' : 'flowWord'}
            style={{ animationDelay: delay + interval * i + 'ms' }}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </>
  )
}
