import { useState } from 'react'
import type { Answer } from '@models/exam.types'
export function PrioritySortView({
  items,
  order,
  done,
}: {
  items: string[]
  order: string[]
  done: (r: Answer) => void
}) {
  const [sorted, sort] = useState<string[]>([])
  return (
    <>
      {sorted.map((v, i) => (
        <b key={v}>
          {i + 1}. {v}
        </b>
      ))}
      {order
        .filter((v) => !sorted.includes(v))
        .map((v) => (
          <button
            key={v}
            onClick={() => {
              const list = [...sorted, v]
              sort(list)
              if (list.length === order.length)
                done({
                  ok: list.join() === items.join(),
                  value: list.join(' → '),
                  expected: items.join(' → '),
                })
            }}
          >
            {v}
          </button>
        ))}
      <button onClick={() => sort([])}>Xếp lại</button>
    </>
  )
}
