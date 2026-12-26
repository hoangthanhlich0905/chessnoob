import { BoardQuizView } from './BoardQuizView'
export function RealIntuitionView({
  options,
  choose,
}: {
  options: string[]
  choose: (v: string) => void
}) {
  return (
    <>
      <small>Thử tìm một nước phòng thủ trước khi quyết định.</small>
      <BoardQuizView options={options} choose={choose} />
    </>
  )
}
