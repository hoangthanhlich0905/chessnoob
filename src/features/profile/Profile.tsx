import { Help } from '../welcome/Help'
import { useState, useEffect } from 'react'
import { Appearance, setting } from './Appearance'
import { useReduced } from '../welcome/StoryPlayer'
import { DailyChoice } from '../welcome/Welcome'
import { aims } from '@content/preferences'
import { Link, useNavigate } from 'react-router-dom'
import { useP, useTs, Back } from '@shared/ui'
import { edit } from '@engine/storage.db'
import { day, streak } from '@engine/fsrs.engine'
import { cached, download } from '@engine/stockfish.service'
import { mistakes } from '@content/exams/exam-blueprints'
import { week } from '@engine/exam.engine'
import { Radar } from '@shared/components/RadarChart'
import { Live } from '../exercises/LiveStockfishView'
import { start } from '@engine/chess-core'
import {
  Settings,
  Database,
  Swords,
  ChevronRight,
  Download,
} from 'lucide-react'
import { install } from '../../pwa'
export function SettingsView() {
  const reduced = useReduced()
  const nav = useNavigate(),
    p = useP(),
    s = p.settings,
    [ready, set] = useState(false),
    [status, msg] = useState('')
  useEffect(() => {
    cached()
      .then(set)
      .catch(() => {})
  }, [])
  return (
    <div className="narrow stack">
      <Back to="/profile" label="Hồ sơ" />
      <div className="personal panel stack">
        <h2>Hồ sơ học tập</h2>
        <label className="row">
          Tên của bạn
          <input
            placeholder="Tên hoặc biệt danh"
            maxLength={28}
            value={s.displayName}
            onChange={(e) => setting('displayName', e.target.value)}
          />
        </label>
        <label className="row">
          Mục tiêu
          <select
            value={s.goal}
            onChange={(e) => setting('goal', e.target.value)}
          >
            {aims.map((x) => (
              <option value={x.key} key={x.key}>
                {x.title}
              </option>
            ))}
          </select>
        </label>
        <DailyChoice
          inSettings
          s={s}
          set={(v) =>
            edit((d) => {
              Object.assign(d.settings, v)
            })
          }
        />
      </div>
      <div className="panel">
        <Appearance />
      </div>
      <div className="panel stack studyRules">
        <h3 className="withHelp">
          Học và ôn tập
          <Help topic="free" />
        </h3>
        {(
          [
            ['free', 'Khám phá tự do'],
            ['early', 'Mở Đại đề sớm'],
            ['casual', 'Chấm sau mỗi câu'],
            ['sound', 'Âm thanh'],
            ['lowMotion', 'Giảm chuyển động'],
          ] as const
        ).map(([k, n]) => (
          <label
            className="row"
            key={k}
            data-guide={k === 'free' ? 'free' : undefined}
          >
            {n}
            <input
              type="checkbox"
              checked={k === 'lowMotion' ? reduced : s[k]}
              onChange={() =>
                edit((d) => {
                  if (k === 'lowMotion') {
                    d.settings.lowMotion = !reduced
                    d.settings.allowMotion = reduced
                  } else d.settings[k] = !s[k]
                })
              }
            />
          </label>
        ))}
        {([['limit', 'Trần ôn mỗi ngày', [15, 25, 40]]] as const).map(
          ([k, n, values]) => (
            <label className="row" key={k}>
              {n}
              <select
                value={s[k]}
                onChange={(e) =>
                  edit((d) => {
                    d.settings[k] = Number(e.target.value)
                  })
                }
              >
                {values.map((v) => (
                  <option key={v} value={v}>
                    {v || 'Không giới hạn'}
                  </option>
                ))}
              </select>
            </label>
          ),
        )}
      </div>
      <div className="panel stack">
        <h3 className="withHelp">
          Hướng dẫn
          <Help topic="settings" />
        </h3>
        <Link className="btn" to="/basics">
          Tập đi từng quân
        </Link>
        <button
          onClick={() => {
            setting('tour', 0)
          }}
        >
          Xem lại hướng dẫn
        </button>
        <button
          onClick={() => {
            nav('/gioi-thieu', { state: { settings: true } })
          }}
        >
          Xem màn hình giới thiệu
        </button>
      </div>
      <div className="panel stack offlinePanel">
        <h3 className="withHelp" data-guide={ready ? 'offline' : undefined}>
          Máy cờ ngoại tuyến
          <Help topic="offline" />
        </h3>
        {ready ? (
          'Đã sẵn sàng'
        ) : (
          <button
            data-guide="offline"
            disabled={status === 'Đang tải…'}
            onClick={async () => {
              msg('Đang tải…')
              try {
                await download()
                set(await cached())
                msg('')
              } catch {
                msg('Tải chưa thành công. Hãy thử lại khi có mạng.')
              }
            }}
          >
            <Download />
            Tải máy cờ · 7,3 MB
          </button>
        )}
        {status}
      </div>
      <div className="panel stack">
        <button onClick={install}>Cài đặt ứng dụng</button>
        <p>
          Trên Chrome Android, mở menu ba chấm rồi chọn Cài đặt ứng dụng. Mở khi
          có mạng lần đầu và tải máy cờ để đấu tập ngoại tuyến.
        </p>
      </div>
      <small>
        <a href={import.meta.env.BASE_URL + 'THIRD-PARTY.txt'}>
          ChessNoob · GPL-3.0
        </a>{' '}
        · Chessground · Stockfish 17.1 · Quân cờ ChessNoob · Biên bản PGN Mentor
      </small>
      {location.hostname.endsWith('.github.io') && (
        <a
          href={
            'https://github.com/' +
            location.hostname.split('.')[0] +
            '/chessnoob'
          }
        >
          Mã nguồn & giấy phép
        </a>
      )}
    </div>
  )
}
export default function Profile() {
  const p = useP(),
    ts = useTs(),
    [selected, set] = useState<string[]>([]),
    [playing, go] = useState(false),
    [saved, show] = useState(false),
    top = week(p).slice(0, 2)
  if (playing)
    return (
      <div className="stack">
        <button onClick={() => go(false)}>Rời phòng đấu</button>
        <Live fen={start} />
      </div>
    )
  return (
    <div className="two">
      <div className="stack">
        <div className="panel stack skillCard">
          <h2 className="withHelp">
            Tám kỹ năng
            <Help topic="radar" />
          </h2>
          <Radar />
          <div className="row">
            <b>{streak(p)} ngày liên tiếp</b>
            <b>{Object.keys(p.mastery).length} bài đã học</b>
          </div>
        </div>
        <Link
          className="line backupLink"
          data-guide="backup"
          to="/profile/backup"
        >
          <Database />
          <b className="grow">Sao lưu & chuyển máy</b>
          {Date.now() - Math.max(p.backup, p.created) > 14 * 86400000 && (
            <span className="dot" />
          )}
          <ChevronRight />
        </Link>
        <Link
          className="line"
          data-guide="settings"
          replace={p.settings.tour >= 0}
          to="/profile/settings"
        >
          <Settings />
          <b className="grow">Cài đặt</b>
          <ChevronRight />
        </Link>
      </div>
      <div className="stack">
        <div className="panel stack logCard">
          <h2 className="withHelp">
            Sổ hậu kiểm nhanh
            <Help topic="log" />
          </h2>
          <p>Ván vừa rồi, bạn vấp ở đâu?</p>
          <div className="inline wrap" data-guide="log">
            {Object.keys(mistakes).map((x) => (
              <button
                key={x}
                className={selected.includes(x) ? 'active' : ''}
                onClick={() => {
                  show(false)
                  set(
                    selected.includes(x)
                      ? selected.filter((v) => v !== x)
                      : [...selected.slice(-1), x],
                  )
                }}
              >
                {x}
              </button>
            ))}
          </div>
          <button
            disabled={!selected.length}
            className="primary"
            onClick={() => {
              edit((d) => {
                for (const tag of selected)
                  d.mistakes.push({ day: day(), id: crypto.randomUUID(), tag })
              })
              set([])
              show(true)
            }}
          >
            {saved ? 'Đã ghi vào sổ' : 'Lưu lỗi'}
          </button>
        </div>
        {top.length > 0 && (
          <div className="panel stack">
            <h3>Điểm cần ôn tuần này</h3>
            {top.map(([k, v]) => {
              const [t, u] = mistakes[k]
              return (
                <Link
                  className="weeklyTopic"
                  key={k}
                  to={'/track/' + t + '?unit=' + u}
                >
                  <div className="meter">
                    <div style={{ width: (100 * v) / top[0][1] + '%' }} />
                  </div>
                  {k} · {v} lần →{' '}
                  {
                    ts.find((x) => x.id === t)?.units.find((x) => x.id === u)
                      ?.title
                  }
                </Link>
              )
            })}
          </div>
        )}
        <button onClick={() => go(true)}>
          <Swords />
          Phòng đấu tập nhanh
        </button>
      </div>
    </div>
  )
}
