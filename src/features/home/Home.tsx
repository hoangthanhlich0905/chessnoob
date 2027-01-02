import { Help } from '../welcome/Help'
import {
  ArrowRight,
  ChevronRight,
  LockKeyhole,
  Check,
  Settings2,
  Clock3,
  Layers,
  NotebookPen,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useP, useTs, path, Locked, Pop, Bar } from '@shared/ui'
import { percent, missing } from '@engine/unlock.engine'
import { sources, reviewableIds } from '@engine/catalog'
import type { Track } from '@models/track.types'
import { daily, due, day } from '@engine/fsrs.engine'
import { aims, chessmen } from '@content/preferences'

function Habit() {
  const p = useP(),
    { lessons, reviews } = daily(p),
    n = lessons + reviews,
    target = p.settings.target
  const now = new Date(),
    index = (now.getDay() + 6) % 7
  return (
    <section className="habit panel">
      <div className="row">
        <h3>Hôm nay</h3>
        <Link
          to="/profile/settings"
          title="Chỉnh mục tiêu"
          aria-label="Chỉnh mục tiêu"
        >
          <Settings2 size={19} />
        </Link>
      </div>
      <div className="row habitGoal" data-guide="habit">
        <Help topic="habit" />
        <span className="grow">
          {n >= target ? 'Đã đạt mục tiêu bài học' : 'Mục tiêu lượt học'}
        </span>
        <b>
          {n}/{target} lượt
        </b>
      </div>
      <Bar value={Math.min((n / target) * 100, 100)} />
      <div className="days">
        {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((v, i) => {
          const date = day(now, i - index),
            active = p.days[date]
          return (
            <div className={i === index ? 'now' : ''} key={date}>
              {v}
              <span className={active ? 'done' : ''}>
                {active ? <Check size={15} /> : Number(date.slice(-2))}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default function Home() {
  const ts = useTs(),
    p = useP(),
    [locked, set] = useState<Track>(),
    nav = useNavigate()
  const normal = ts.filter((t) => !t.side),
    groups = [...new Set(normal.map((t) => t.group))]
  const ss = sources(ts),
    goal = aims.find((a) => a.key === p.settings.goal)?.track
  const last = ss.find((s) => s.lesson.id === p.last),
    pending = ss.filter(
      (s) => !p.mastery[s.lesson.id] && !missing(p, ts, s.track, s.unit).length,
    )
  const current =
    pending.find((s) => s.track.id === goal) ??
    pending.find((s) => s.track === last?.track) ??
    pending[0] ??
    last ??
    ss[0]
  const [group, choose] = useState(
    current.track.side ? groups[0] : current.track.group,
  )
  const count = due(p, reviewableIds(ts)).length,
    bypassAttempt = p.attempts.find((a) => !a.end && a.bypass)
  const tracks = normal.filter((t) => t.group === group)
  return (
    <div className="dashboard">
      <section className="todayLesson">
        <div className="overline">
          Bài học tiếp theo
          <Help topic="today" />
        </div>
        <h1>{current.lesson.title}</h1>
        <div className="inline">
          <span>{current.track.name} · </span>
          <Clock3 size={14} />5 phút
        </div>
        <Link data-guide="today" className="btn primary" to={path(current)}>
          {p.last ? 'Học tiếp' : 'Bắt đầu học'} <ArrowRight size={19} />
        </Link>
      </section>
      <Habit />
      <section className="curriculum">
        <div className="row">
          <h2 className="withHelp">
            Lộ trình học
            <Help topic="phases" />
          </h2>
          <small>
            {normal.filter((t) => percent(p, t) === 100).length}/{normal.length}{' '}
            học phần
          </small>
        </div>
        <div className="phases" data-guide="phases">
          {groups.map((g) => (
            <button
              key={g}
              aria-pressed={group === g}
              onClick={() => choose(g)}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="pathList" key={group}>
          {tracks.map((t, i) => {
            const blocked = t.units.every((u) => missing(p, ts, t, u).length),
              value = percent(p, t),
              active = current.track.id === t.id
            const completed = t.units.filter(
              (u) => percent(p, u) === 100,
            ).length
            return (
              <button
                key={t.id}
                className={
                  'stageRow ' +
                  (active ? 'here ' : '') +
                  (blocked ? 'shut' : '')
                }
                onClick={() => (blocked ? set(t) : nav('/track/' + t.id))}
              >
                <span className="pathIcon">
                  <img
                    alt=""
                    src={
                      import.meta.env.BASE_URL +
                      'pieces/' +
                      p.settings.set +
                      '/' +
                      (active || i % 2 === 1 ? 'white' : 'black') +
                      '-' +
                      (chessmen[t.icon] ?? 'pawn') +
                      '.svg'
                    }
                  />
                </span>
                <div className="grow">
                  <b>{t.name}</b>
                  <div className="inline">
                    <small>
                      {completed}/{t.units.length} chương
                    </small>
                    <div className="miniSteps">
                      {t.units.map((u) => (
                        <i
                          key={u.id}
                          className={percent(p, u) === 100 ? 'filled' : ''}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                {blocked ? (
                  <LockKeyhole aria-label="Đang khóa" size={18} />
                ) : value === 100 ? (
                  <Check size={18} />
                ) : (
                  <ChevronRight size={20} />
                )}
              </button>
            )
          })}
        </div>
      </section>
      <div className="sidePractice stack">
        <Link className="line" to="/">
          <NotebookPen />
          <div className="grow">
            <b>Cuốn sổ Kế hoạch</b>
            <small>Xem checklist tăng Elo & lịch sử ván đấu hôm nay</small>
          </div>
          <ChevronRight />
        </Link>
        {bypassAttempt && (
          <Link className="line" to={'/exam/run/' + bypassAttempt.id}>
            Làm tiếp bài thi vượt cấp · {bypassAttempt.answers.length}/
            {bypassAttempt.questions.length}
            <ChevronRight />
          </Link>
        )}
        {count > 0 && (
          <Link className="line" to="/review">
            <Layers />
            Ôn {count} bài đến hạn <ChevronRight />
          </Link>
        )}
      </div>
      {locked && (
        <Pop title={locked.name} close={() => set(undefined)}>
          <Locked
            t={locked}
            u={missing(p, ts, locked).length ? undefined : locked.units[0]}
          />
        </Pop>
      )}
    </div>
  )
}
