import { useP } from '@shared/ui'
export function PromotionPicker({
  choose,
  side,
}: {
  choose: (v: string) => void
  side: string
}) {
  const p = useP()
  return (
    <div className="promotion">
      <div className="panel stack">
        <h3>Phong cấp</h3>
        {['Hậu', 'Xe', 'Tượng', 'Mã'].map((n, i) => (
          <button key={n} onClick={() => choose('qrbn'[i])}>
            <img
              alt=""
              className="samplePiece"
              src={
                import.meta.env.BASE_URL +
                'pieces/' +
                p.settings.set +
                '/' +
                side +
                '-' +
                ['queen', 'rook', 'bishop', 'knight'][i] +
                '.svg'
              }
            />
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}
