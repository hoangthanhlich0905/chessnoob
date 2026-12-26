import { Help } from '../welcome/Help'
import { useState } from 'react'
import { SlidersHorizontal, Check } from 'lucide-react'
import { useP, Pop } from '@shared/ui'
import { boards, sets, accents } from '@content/preferences'
import { edit } from '@engine/storage.db'
import type { UserSettings } from '@models/progress.types'
import { Board } from '@shared/components/ChessBoard'
import { start } from '@engine/chess-core'
export function setting<K extends keyof UserSettings>(
  k: K,
  v: UserSettings[K],
) {
  return edit((p) => {
    p.settings[k] = v
  })
}
export function Appearance({ compact = false }: { compact?: boolean }) {
  const s = useP().settings
  return (
    <div className="appearance stack">
      {!compact && (
        <div className="row">
          <h3>Giao diện</h3>
        </div>
      )}
      <div className="swatches accents">
        {accents.map(([key, label, color]) => (
          <button
            key={key}
            aria-pressed={s.accent === key}
            onClick={() => setting('accent', key)}
          >
            <span style={{ background: color }} />
            {label}
          </button>
        ))}
      </div>
      <div className="look">
        <div className="previewBoard">
          <Board fen={start} />
        </div>
        <div className="stack choices">
          <b className="withHelp">
            Màu bàn cờ
            <Help topic="board" />
          </b>
          <div className="swatches" data-guide="board">
            {boards.map(([key, label, x, y]) => (
              <button
                key={key}
                aria-pressed={s.board === key}
                onClick={() => setting('board', key)}
              >
                <i
                  style={{
                    background:
                      'conic-gradient(' +
                      y +
                      ' 25%,' +
                      x +
                      ' 0 50%,' +
                      y +
                      ' 0 75%,' +
                      x +
                      ' 0)',
                  }}
                />
                {label}
              </button>
            ))}
          </div>
          <b>Bộ quân</b>
          <div className="swatches">
            {sets.map(([key, label]) => (
              <button
                key={key}
                aria-pressed={s.set === key}
                onClick={() => setting('set', key)}
              >
                <img
                  alt=""
                  width="30"
                  className="samplePiece"
                  src={
                    import.meta.env.BASE_URL +
                    'pieces/' +
                    key +
                    '/black-knight.svg'
                  }
                />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="row coordOptions">
        <b>Tọa độ</b>
        <div className="tabs split">
          {(['small', 'regular', 'off'] as const).map((key, i) => (
            <button
              key={key}
              className={s.coordinates === key ? 'active' : ''}
              onClick={() => setting('coordinates', key)}
            >
              {['Nhỏ', 'Vừa', 'Ẩn'][i]}
            </button>
          ))}
        </div>
      </div>
      {(
        [
          ['shadows', 'Bóng quân cờ'],
          ['showMoves', 'Dấu chấm nước đi hợp lệ'],
        ] as const
      ).map(([k, v]) => (
        <label className="row" key={k}>
          {v}
          <input
            type="checkbox"
            checked={s[k]}
            onChange={() => setting(k, !s[k])}
          />
        </label>
      ))}
    </div>
  )
}
export function QuickLook() {
  const [open, set] = useState(false)
  return (
    <>
      <button
        className="roundBtn"
        title="Tùy chỉnh bàn cờ"
        aria-label="Tùy chỉnh bàn cờ"
        onClick={() => set(true)}
      >
        <SlidersHorizontal />
      </button>
      {open && (
        <Pop title="Tùy chỉnh bàn cờ" close={() => set(false)}>
          <Appearance compact />
          <button className="primary" onClick={() => set(false)}>
            <Check size={18} /> Xong
          </button>
        </Pop>
      )}
    </>
  )
}
