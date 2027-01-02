import { Help } from '../welcome/Help'
import {
  useP,
  useTs,
  Back,
  Locked,
  Pop,
  Bar,
  path,
  colorName,
  levels,
} from '@shared/ui'
import { percent, missing } from '@engine/unlock.engine'
import { useParams, Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, Check, LockKeyhole, Shuffle } from 'lucide-react'
import { useState } from 'react'
import type { UnitDefinition } from '@models/track.types'
import { reminders } from '@content/openings/plans'
import { chessmen } from '@content/preferences'
import { sources } from '@engine/catalog'
export default function Path() {
  const ts = useTs(),
    { id } = useParams(),
    [params] = useSearchParams(),
    p = useP(),
    t = ts.find((x) => x.id === id)!,
    [lock, set] = useState<UnitDefinition>()
  if (!t) return <Back to="/" />
  const focus = params.get('unit')
  const all = sources([t]).filter((s) => !missing(p, ts, t, s.unit).length)
  const lineLessons = all.filter((s) => s.lesson.lines?.length)
  const next = all.find((s) => !p.mastery[s.lesson.id]) ?? all[0]
  const firstStrategyIdx = t.side
    ? t.units.findIndex((u) => u.lessons.every((l) => !l.lines?.length))
    : -1
  return (
    <div className="narrow stack">
      <Back
        to={t.side ? '/openings/' + t.side : '/path'}
        label={t.side ? colorName(t.side) : 'Lộ trình'}
      />
      <div className="panel stack trackCover">
        <div className="inline">
          <div className="grow">
            <span className="overline">
              {t.side ? colorName(t.side) : t.group}
            </span>
            <h2>{t.name}</h2>
            <small className="withHelp">
              {sources([t]).filter((x) => p.mastery[x.lesson.id]).length}/
              {sources([t]).length} bài · {percent(p, t)}%
              <Help topic="mastery" />
            </small>
          </div>
          <img
            src={
              import.meta.env.BASE_URL +
              'pieces/' +
              p.settings.set +
              '/' +
              (t.side ?? 'white') +
              '-' +
              (chessmen[t.icon] ?? 'king') +
              '.svg'
            }
            alt=""
          />
        </div>
        <Bar value={percent(p, t)} />
        <div className="inline wrap">
          {next && (
            <Link className="btn primary" to={path(next)}>
              {percent(p, t) === 100
                ? 'Học lại'
                : percent(p, t) > 0
                  ? 'Học tiếp'
                  : 'Bắt đầu học'}
              <ChevronRight size={18} />
            </Link>
          )}
          {t.side && lineLessons.length > 0 && (
            <Link
              className="btn"
              to={
                path(
                  lineLessons[Math.floor(Math.random() * lineLessons.length)],
                ) + '?drill=1'
              }
            >
              <Shuffle size={18} /> Luyện biến ngẫu nhiên
            </Link>
          )}
        </div>
      </div>
      <div className="route">
        {t.units.map((u, i) => {
          const locked = missing(p, ts, t, u).length > 0,
            done = percent(p, u) === 100
          const isStrategyStage =
            Boolean(t.side) && u.lessons.every((l) => !l.lines?.length)
          const stageBanner =
            t.side && firstStrategyIdx > 0 && i === 0
              ? {
                  tag: 'Giai đoạn 1 · Hình cờ & Biến nền tảng',
                  desc: 'Nắm khung thế cờ, biến chính và bẫy sớm (có thể bật "Tự đoán" để không học thụ động).',
                }
              : t.side && firstStrategyIdx >= 0 && i === firstStrategyIdx
                ? {
                    tag: 'Giai đoạn 2 · Tấn công, Phòng thủ, Cải thiện & Điểm yếu',
                    desc: 'Học xong hình cờ thì làm gì tiếp? Luyện chủ động bằng so sánh nước, tìm điểm yếu, giải đòn và đấu thực chiến.',
                  }
                : null
          const label = (
            <>
              <span
                className={'num ' + (done ? 'done' : locked ? 'locked' : '')}
              >
                {locked ? (
                  <LockKeyhole size={19} />
                ) : done ? (
                  <Check size={20} strokeWidth={2.8} />
                ) : (
                  i + 1
                )}
              </span>
              <div className="grow">
                <b>{u.title}</b>
                <small>
                  {t.side
                    ? u.lessons.filter((x) => p.mastery[x.id]).length +
                      '/' +
                      u.lessons.length +
                      (isStrategyStage ? ' bài thực chiến' : ' bài')
                    : levels[p.mastery[u.lessons[0].id] || 0]}
                </small>
              </div>
              <ChevronRight />
            </>
          )
          const node = locked ? (
            <button onClick={() => set(u)} className="line">
              {label}
            </button>
          ) : !t.side && u.lessons.length === 1 ? (
            <Link
              className={focus === u.id ? 'line active' : 'line'}
              to={'/lesson/' + u.lessons[0].id}
            >
              {label}
            </Link>
          ) : (
            <details
              className="panel"
              open={
                params.get('unit') === u.id ||
                i === t.units.findIndex((v) => percent(p, v) < 100)
              }
            >
              <summary className="line">{label}</summary>
              {reminders[u.id] && (
                <p className="chapterNote">{reminders[u.id]}</p>
              )}
              {u.lessons.map((l) => (
                <Link className="line sub" key={l.id} to={'/lesson/' + l.id}>
                  <div className="grow">
                    {l.title}
                    <small>
                      {l.lines
                        ? {
                            core: 'Rất hay gặp',
                            standard: 'Hay gặp',
                            deep: 'Vũ khí phụ',
                          }[l.lines[0].frequency]
                        : `Thực chiến · ${l.activities.length} bài tập`}{' '}
                      · {levels[p.mastery[l.id] || 0]}
                    </small>
                  </div>
                  <ChevronRight />
                </Link>
              ))}
            </details>
          )
          return (
            <div key={u.id} className="stack routeUnit">
              {stageBanner && (
                <div className="openingStageHead">
                  <span className="overline">{stageBanner.tag}</span>
                  <small>{stageBanner.desc}</small>
                </div>
              )}
              {node}
            </div>
          )
        })}
      </div>
      {lock && (
        <Pop title={lock.title} close={() => set(undefined)}>
          <Locked t={t} u={missing(p, ts, t).length ? undefined : lock} />
        </Pop>
      )}
    </div>
  )
}
