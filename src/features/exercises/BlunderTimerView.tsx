import { useEffect, useState } from 'react'
export function BlunderTimerView({
  limit,
  expired,
}: {
  limit: number
  expired: () => void
}) {
  const [end] = useState(() => Date.now() + limit * 1000),
    [seconds, tick] = useState(limit)
  useEffect(() => {
    const id = setInterval(() => {
      const left = Math.ceil((end - Date.now()) / 1000)
      if (left <= 0) {
        clearInterval(id)
        expired()
      } else tick(left)
    }, 200)
    return () => clearInterval(id)
  }, [end])
  return <b className="eyebrow">{seconds} giây</b>
}
