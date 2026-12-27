import { Help } from '../welcome/Help'
import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight, Upload, Plus } from 'lucide-react'
import { path, useTs, useP, colorName, Bar, Pop } from '@shared/ui'
import { Board } from '@shared/components/ChessBoard'
import { position } from '@engine/chess-core'
import { percent, missing } from '@engine/unlock.engine'
import { edit } from '@engine/storage.db'
import { imported } from '@engine/pgn-importer'
import { sources } from '@engine/catalog'
import { due } from '@engine/fsrs.engine'
export default function Lobby() {
  const side = useParams().side === 'black' ? 'black' : 'white',
    ts = useTs(),
    p = useP(),
    nav = useNavigate()
  const [modal, set] = useState(false),
    [pgn, text] = useState(''),
    [title, name] = useState(''),
    [err, msg] = useState('')
  const list = ts.filter((t) => t.side === side),
    ss = sources(list),
    n = due(p).filter((id) => ss.some((s) => s.lesson.id === id)).length
  function submit() {
    try {
      const pack = {
        side,
        title: title.trim() || 'Biến cá nhân',
        id: 'pgn-' + crypto.randomUUID(),
        pgn,
      } as const
      imported(pack)
      edit((d) => {
        d.packs.push(pack)
      })
      set(false)
      nav('/track/' + pack.id)
    } catch {
      msg(
        'Không thể đọc biến. Kiểm tra ký hiệu nước đi, thế ban đầu và bên luyện.',
      )
    }
  }
  return (
    <div className="narrow stack openingsPage">
      <div className="inline wingPicker">
        <div data-guide="wings" className="tabs split grow wingTabs">
          {['white', 'black'].map((s, i) => (
            <Link
              key={s}
              aria-current={side === s ? 'page' : undefined}
              className={side === s ? 'active' : ''}
              to={'/openings/' + s}
            >
              <img
                className="samplePiece"
                width="28"
                alt=""
                src={
                  import.meta.env.BASE_URL +
                  'pieces/' +
                  p.settings.set +
                  '/' +
                  (i ? 'black' : 'white') +
                  '-king.svg'
                }
              />{' '}
              {colorName(s)}
            </Link>
          ))}
        </div>
        <Help topic="wings" />
      </div>
      <div className="illustratedBanner openingIntro">
        <div className="overline">{colorName(side)}</div>
        {ss.length > 0 ? (
          <>
            <h2 className="withHelp">
              {ss.filter((x) => p.mastery[x.lesson.id] >= 3).length}/{ss.length}{' '}
              bài tinh thông
              <Help topic="mastery" />
            </h2>
            <small>{n} bài đến hạn ôn</small>
            <Link className="btn bannerAction" to={'/review/' + side}>
              Ôn tập <ArrowRight size={16} />
            </Link>
          </>
        ) : (
          <>
            <h2>Chưa có khai cuộc sẵn</h2>
            <small>
              Kho khai cuộc {colorName(side).toLowerCase()} đang tạm trống. Bạn
              vẫn có thể nhập PGN cá nhân bên dưới.
            </small>
          </>
        )}
      </div>
      {list.map((t) => {
        const lessons = sources([t]),
          next =
            lessons.find(
              (s) =>
                !p.mastery[s.lesson.id] && !missing(p, ts, t, s.unit).length,
            ) ?? lessons[0]
        const fen = t.preview
          ? position(t.preview)
          : lessons[0].lesson.lines?.[0].startFen
        return (
          <section
            className={'panel ' + (fen ? 'openingShelf' : 'stack')}
            key={t.id}
          >
            {fen && (
              <div className="thumbnail" aria-hidden="true">
                <Board coords={false} side={side} fen={fen} />
              </div>
            )}
            <div className="stack">
              <Link className="row" to={'/track/' + t.id}>
                <div>
                  <span className="overline">{t.eco || 'Cá nhân'}</span>
                  <h2>{t.name}</h2>
                  <small>
                    {t.units.length} chương · {lessons.length} bài
                  </small>
                </div>
                <ChevronRight />
              </Link>
              <div className="inline">
                <Bar value={percent(p, t)} />
                <b>{percent(p, t)}%</b>
              </div>
              <div className="inline wrap">
                <Link className="btn primary grow" to={path(next)}>
                  {percent(p, t) === 100
                    ? 'Luyện lại'
                    : percent(p, t)
                      ? 'Học tiếp'
                      : 'Bắt đầu học'}
                  <ArrowRight size={17} />
                </Link>
                <Link to={'/track/' + t.id} className="btn grow">
                  Xem chương
                </Link>
              </div>
            </div>
          </section>
        )
      })}
      <div className="row">
        <b>Độ sâu luyện</b>
        <select
          value={p.settings.depth}
          onChange={(e) =>
            edit((d) => {
              d.settings.depth = +e.target.value
            })
          }
        >
          {[6, 10, 0].map((x) => (
            <option key={x} value={x}>
              {x ? x + ' nước' : 'Toàn biến'}
            </option>
          ))}
        </select>
      </div>
      <div className="inline">
        <button
          data-guide="pgn"
          className="importButton grow"
          onClick={() => set(true)}
        >
          <Plus />
          Nhập PGN cá nhân
        </button>
        <Help topic="pgn" />
      </div>
      {modal && (
        <Pop title={'Nhập PGN · ' + colorName(side)} close={() => set(false)}>
          <input
            placeholder="Tên bộ biến"
            value={title}
            onChange={(e) => name(e.target.value)}
          />
          <input
            type="file"
            accept=".pgn,.txt"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (!file) return
              try {
                text(await file.text())
              } catch {
                msg('Không đọc được tệp. Hãy thử dán nội dung biên bản.')
              }
            }}
          />
          <textarea
            rows={6}
            placeholder="1. e4 e5 (1... c5) 2. Nf3 {Phát triển mã}"
            value={pgn}
            onChange={(e) => text(e.target.value)}
          />
          {err && <p>{err}</p>}
          <button className="primary" onClick={submit}>
            <Upload />
            Lưu vào kho
          </button>
        </Pop>
      )}
    </div>
  )
}
