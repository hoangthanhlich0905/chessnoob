import { LockKeyhole } from 'lucide-react'
import { BoardQuizView } from './BoardQuizView'
import { useState } from 'react'
export function BlindCalcView({
  options,
  choose,
}: {
  options: string[]
  choose: (v: string) => void
}) {
  const [ready, show] = useState(false)
  return ready ? (
    <BoardQuizView options={options} choose={choose} />
  ) : (
    <>
      <small>Bàn cờ đang khóa. Hãy tính trong đầu trước khi chọn.</small>
      <button onClick={() => show(true)}>
        <LockKeyhole size={17} /> Tôi đã tính xong
      </button>
    </>
  )
}
