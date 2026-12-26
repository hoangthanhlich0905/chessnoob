import { Help } from '../welcome/Help'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { Back, useP, useTs, Bar } from '@shared/ui'
import { edit, read } from '@engine/storage.db'
import { day, enqueue, award } from '@engine/fsrs.engine'
import { generate, bank } from '@engine/exam.engine'
import { sources } from '@engine/catalog'
import { grandReady, percent } from '@engine/unlock.engine'
import { cached } from '@engine/stockfish.service'
import type { Answer } from '@models/exam.types'
import { Radar } from '@shared/components/RadarChart'
import { Exercise } from '../exercises/ExerciseHost'
import { Replay } from './Replay'
import { ChevronRight, Trophy, LockKeyhole } from 'lucide-react'
export function Exam() {
  const ts = useTs(),
    p = useP(),
    { id, bypass } = useParams(),
    nav = useNavigate(),
    [topic, set] = useState('all'),
    [preview, show] = useState<number>(),
    [err, msg] = useState(''),
    [busy, wait] = useState(false)
  const a = p.attempts.find((x) => x.id === id),
    active = p.attempts.filter((x) => !x.end),
    settings = p.settings,
    all = grandReady(p, ts)
  const left =
    settings.exams -
    p.attempts.filter((x) => !x.bypass && x.day === day()).length
  const permitted =
    bypass || ((!settings.exams || left > 0) && (topic !== 'all' || all))
  async function begin() {
    wait(true)
    try {
      const attempt = generate(
        p,
        ts,
        topic,
        bypass,
        !navigator.onLine && !(await cached()),
      )
      await edit((d) => {
        d.attempts.unshift(attempt)
      })
      nav('/exam/run/' + attempt.id)
    } catch {
      msg('Không thể tạo đề từ các bài đã chọn.')
    } finally {
      wait(false)
    }
  }
  if (!a)
    return (
      <div className="narrow stack">
        <Back
          to={bypass ? '/' : '/profile/settings'}
          label={bypass ? 'Lộ trình' : 'Cài đặt đề'}
        />
        {active.map((x) => (
          <Link key={x.id} to={'/exam/run/' + x.id} className="line good">
            <div className="grow">
              <b>Tiếp tục đề đang làm</b>
              <small>
                {x.title} · {x.answers.length}/{x.questions.length}
              </small>
            </div>
            <ChevronRight />
          </Link>
        ))}
        <div className="panel stack examIntro">
          <Trophy size={34} color="var(--signal)" />
          <h2 className="withHelp">
            {bypass ? 'Thi vượt cấp' : 'Đấu trường giải đề'}
            {!bypass && <Help topic="exam" />}
          </h2>
          {bypass ? (
            <p>8 câu về kiến thức nền. Đúng ít nhất 80% để mở khóa.</p>
          ) : (
            <>
              <select
                data-guide="exam"
                value={topic}
                onChange={(e) => set(e.target.value)}
              >
                <option value="all">Đại đề tổng hợp</option>
                {ts.map((t) => (
                  <option
                    key={t.id}
                    value={t.id}
                    disabled={percent(p, t) < 100 && !settings.free}
                  >
                    {t.name} · {percent(p, t)}%
                  </option>
                ))}
              </select>
              {!all && topic === 'all' && (
                <p>
                  Hoàn thành tám học phần chính và một khai cuộc mỗi bên để mở
                  Đại đề. Bạn cũng có thể mở sớm trong{' '}
                  <Link to="/profile/settings">Cài đặt</Link>.
                </p>
              )}
              <div className="inline">
                <div data-guide="testLength" className="tabs split grow">
                  {[8, 15, 25].map((n) => (
                    <button
                      className={n === settings.length ? 'active' : ''}
                      key={n}
                      onClick={() =>
                        edit((d) => {
                          d.settings.length = n
                        })
                      }
                    >
                      {n} câu
                    </button>
                  ))}
                </div>
                <Help topic="testLength" />
              </div>
              <small>
                {settings.casual ? 'Chấm từng câu' : 'Chấm cuối đề'} ·{' '}
                {settings.exams
                  ? 'Còn ' + Math.max(left, 0) + ' lượt hôm nay'
                  : 'Không giới hạn'}
              </small>
            </>
          )}
          <button
            className="primary"
            disabled={!permitted || busy}
            onClick={begin}
          >
            {!permitted && <LockKeyhole size={17} />} Bắt đầu làm đề
          </button>
          {err}
        </div>
        {p.attempts.some((x) => x.end) && <h2>Lịch sử làm đề</h2>}
        {p.attempts
          .filter((x) => x.end)
          .map((x) => (
            <Link key={x.id} to={'/exam/run/' + x.id} className="line">
              <div className="grow">
                {x.title}
                <small>{x.day}</small>
              </div>
              <b>
                {x.answers.filter((y) => y.ok).length}/{x.answers.length}
              </b>
              <ChevronRight />
            </Link>
          ))}
      </div>
    )
  if (a.end) return <Report />
  const i = a.answers.length,
    n = a.questions.length,
    q = a.questions[preview ?? i]
  async function save(r: Answer) {
    if (read().attempts.find((x) => x.id === id)?.answers.length !== i) return
    await edit((d) => {
      const x = d.attempts.find((x) => x.id === id)!
      x.answers.push(r)
      x.elapsed = Date.now() - x.started
      if (x.answers.length === n) {
        x.end = Date.now()
        const pass = x.answers.filter((v) => v.ok).length / n >= 0.8
        if (x.bypass && pass) d.passes.push(x.bypass)
        award(d, pass)
      }
    })
    if (a?.casual && i < n - 1) show(i)
  }
  function skip() {
    edit((d) => {
      const x = d.attempts.find((x) => x.id === id)!
      x.questions[i] = bank(sources(ts)).find(
        (z) => z.item.type === 'tactical-puzzle' && !z.origin.side,
      )!
    })
  }
  return (
    <div className="stack">
      <Back to="/exam" label="Lưu và rời đề" />
      <div className="row">
        <b>{a.title}</b>
        <b>
          {i + 1}/{n}
        </b>
      </div>
      <Bar value={(i / n) * 100} />
      {preview !== undefined ? (
        <div
          className={
            a.answers[preview].fen || q.item.fen
              ? 'arena feedbackArena'
              : 'narrow stack feedbackStage'
          }
        >
          {(a.answers[preview].fen || q.item.fen) && (
            <Replay a={q.item} answer={a.answers[preview]} />
          )}
          <div className="stack feedbackStage">
            <div
              className={
                'panel stack feedbackCard ' +
                (a.answers[preview].ok ? 'good' : 'bad')
              }
            >
              <div className="row feedbackHead">
                <h2>{a.answers[preview].ok ? 'Đúng rồi!' : 'Chưa đúng'}</h2>
                {a.answers[preview].value &&
                  a.answers[preview].value.length <= 18 && (
                    <span className="answerTag">
                      {a.answers[preview].value}
                    </span>
                  )}
              </div>
              {a.answers[preview].value &&
                a.answers[preview].value.length > 18 && (
                  <p className="answerText">
                    Bạn chọn · {a.answers[preview].value}
                  </p>
                )}
              <p>{q.item.explanation}</p>
            </div>
            <button className="primary" onClick={() => show(undefined)}>
              Câu tiếp
            </button>
          </div>
        </div>
      ) : (
        q && (
          <Exercise
            key={a.id + i + q.item.type}
            item={q.item}
            done={save}
            skip={skip}
          />
        )
      )}
    </div>
  )
}
function Report() {
  const p = useP(),
    ts = useTs(),
    { id, question } = useParams(),
    a = p.attempts.find((x) => x.id === id)!,
    score = a.answers.filter((x) => x.ok).length,
    n = a.answers.length
  const [retry, start] = useState(false),
    [again, set] = useState<Answer>(),
    [saved, save] = useState(false)
  const i = Number(question),
    q = a.questions[i],
    r = a.answers[i],
    path = '/exam/run/' + id
  if (q) {
    const s = sources(ts).find((s) => s.lesson.id === q.origin.lessonId)
    return (
      <div className="stack">
        <Back to={path} label="Về báo cáo" />
        {retry ? (
          <Exercise
            item={q.item}
            done={(v) => {
              set(v)
              start(false)
            }}
            skip={() => start(false)}
          />
        ) : (
          <div className={q.item.fen ? 'arena' : 'narrow'}>
            <Replay a={q.item} answer={again ?? r} />
            <div className="panel stack">
              <small>
                Câu {i + 1} · {q.item.prompt}
              </small>
              <p className={(again ?? r).ok ? 'good' : 'bad'}>
                Bạn chọn · {(again ?? r).value}
              </p>
              {(again ?? r).expected && (
                <p className="good">Đáp án · {(again ?? r).expected}</p>
              )}
              <p>{q.item.explanation}</p>
              <small>
                {s?.track.name} › {s?.unit.title} › {q.origin.conceptLabel}
              </small>
              {s && (
                <>
                  <Link
                    className="btn primary"
                    to={
                      '/lesson/' +
                      s.lesson.id +
                      '?back=' +
                      encodeURIComponent(path + '/' + i)
                    }
                  >
                    Dịch chuyển học lại ngay
                  </Link>
                  <button
                    onClick={() => {
                      edit((d) => enqueue(d, s.lesson.id))
                      save(true)
                    }}
                  >
                    {saved ? 'Đã thêm vào ôn tập' : 'Đưa vào ôn tập'}
                  </button>
                </>
              )}
              <button onClick={() => start(true)}>Thử lại câu này</button>
            </div>
          </div>
        )}
      </div>
    )
  }
  return (
    <div className="narrow stack">
      <Back to="/exam" label="Đấu trường" />
      <div className="panel stack">
        <small>{a.title}</small>
        <h2 className="withHelp">
          Báo cáo giải phẫu · {score}/{n}
          <Help topic="report" />
        </h2>
        <p>
          {Math.round((100 * score) / n)}% đúng · {Math.ceil(a.elapsed / 1000)}{' '}
          giây{' '}
          {a.bypass && (score / n >= 0.8 ? '· Đã mở khóa' : '· Chưa đủ 80%')}
        </p>
        <Radar exam={a} />
      </div>
      {[...new Set(a.questions.map((x) => x.origin.trackId))].map((k) => (
        <section key={k} className="stack">
          <h3>{ts.find((t) => t.id === k)?.name}</h3>
          {a.answers.map(
            (v, j) =>
              a.questions[j].origin.trackId === k && (
                <Link
                  key={j}
                  className={'line ' + (v.ok ? 'good' : 'bad')}
                  to={path + '/' + j}
                >
                  Câu {j + 1} · {a.questions[j].origin.conceptLabel}
                  <div className="grow" />
                  {v.ok ? 'Đúng' : 'Sai'}
                  <ChevronRight />
                </Link>
              ),
          )}
        </section>
      ))}
    </div>
  )
}
