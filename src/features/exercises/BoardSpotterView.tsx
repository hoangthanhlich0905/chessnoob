import { Layers } from 'lucide-react'
export function BoardSpotterView({
  picked,
  bones,
  skeleton,
  toggle,
}: {
  picked: string
  bones: boolean
  skeleton?: boolean
  toggle: (show: boolean) => void
}) {
  return (
    <>
      {skeleton && (
        <button onClick={() => toggle(!bones)}>
          <Layers size={17} />
          {bones ? 'Hiện đủ quân' : 'Chỉ xem tốt'}
        </button>
      )}
      {picked && <b>Đã chọn {picked}</b>}
    </>
  )
}
