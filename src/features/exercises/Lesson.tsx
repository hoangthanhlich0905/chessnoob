import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Back, useP, useTs, Finish, Bar, Locked } from '@shared/ui'
import { edit } from '@engine/storage.db'
import { sources } from '@engine/catalog'
import { study, daily } from '@engine/fsrs.engine'
import { missing } from '@engine/unlock.engine'
import { FlashcardView } from './FlashcardView'
import { Exercise, shuffle } from './ExerciseHost'
import { Drill } from './OpeningDrillView'
import { Live } from './LiveStockfishView'
import { finalFen, variantTag } from '@engine/opening-drill.engine'
import { sound } from '@shared/components/ChessBoard'
import { useMemo } from 'react'
import { BookOpen, ArrowRight, Swords } from 'lucide-react'
import type { Answer } from '@models/exam.types'
import { boardPractice } from '@engine/board-practice'
import { examples } from '@content/openings/examples'
import type { Grade } from 'ts-fsrs'
import { Replay } from '../exam/Replay'
export default function Lesson() {
  const ts = useTs(),
    p = useP(),
    [params] = useSearchParams(),
    id = useParams().id!,
    s = sources(ts).find((x) => x.lesson.id === id)
  const returnPath = params.get('back') ?? ''
  const sourceExam = p.attempts.find((a) =>
    returnPath.startsWith('/exam/run/' + a.id + '/'),
  )
  const back = sourceExam ? returnPath : undefined,
    review = !s?.track.side && params.has('review')
  const [index, set] = useState(0),
    [answer, result] = useState<Answer>(),
    [stage, change] = useState(review ? 'review' : 'read'),
    [drill, mode] = useState(params.has('drill') || review),
    [variant, select] = useState(() => {
      const n = s?.lesson.lines?.length ?? 1
      return ((s?.track.side ? p.mastery[id] : p.cards[id]?.card.reps) ?? 0) % n
    }),
    [playing, play] = useState(false),
    [game, watch] = useState(-1),
    [chain, step] = useState(0),
    [missed, miss] = useState(false)
  const list = useMemo(() => {
    if (!s?.lesson.challenge) return []
    const units = s.track.units,
      unit = s.unit,
      pool = (
        s.lesson.challenge >= 10 || unit === units.at(-1) ? units : [unit]
      ).flatMap((u) => u.lessons.flatMap((l) => l.lines ?? []))
    return shuffle(pool).slice(0, s.lesson.challenge)
  }, [s?.lesson.id])
  if (!s) return <Back to="/" />
  const { track: t, unit: u } = s
  const l = { ...s.lesson, activities: boardPractice(s.lesson) }
  if (!back && !review && missing(p, ts, t, u).length)
    return (
      <div className="panel stack">
        <Back to={'/track/' + t.id} />
        <Locked t={t} u={u} />
      </div>
    )
  function finish(grade: Grade = 3, hadMistake = missed) {
    edit((d) => {
      study(d, id, hadMistake && grade > 2 ? 2 : grade, review, !t.side)
      if (!t.side && hadMistake && grade !== 1 && d.cards[id])
        d.cards[id].misses++
    })
    change('done')
  }

  if (
    stage !== 'done' &&
    review &&
    (daily(p).reviews >= p.settings.limit || p.settings.freeze)
  )
    return <Back to="/review" label="Đã dừng ôn hôm nay" />
  const v = chain ? list[chain - 1] : l.lines?.[variant],
    a = l.activities[index],
    games = examples[l.id],
    spar = v ? finalFen(v) : l.activities.find((x) => x.fen)?.fen
  const head = (
    <>
      <Back
        to={back ?? (review ? '/review' : '/track/' + t.id)}
        label={back ? 'Quay về báo cáo' : review ? 'Ôn tập' : t.name}
      />
      {back && (
        <div className="notice">
          Đang ôn lỗi từ đề ngày {sourceExam?.day} ·{' '}
          <Link to={back}>Quay về thử lại</Link>
        </div>
      )}
    </>
  )
  if (playing && spar)
    return (
      <div className="stack">
        <button onClick={() => play(false)}>Trở lại bài</button>
        <Live fen={spar} side={t.side} />
      </div>
    )
  if (stage === 'done')
    return (
      <Finish
        s={s}
        back={back}
        review={review}
        nextVariant={
          l.lines && l.lines.length > 1 && !review && !l.challenge
            ? () => {
                select((variant + 1) % l.lines!.length)
                mode(false)
                miss(false)
                change('read')
              }
            : undefined
        }
        nextVariantLabel={
          l.lines && l.lines.length > 1
            ? `Biến tiếp · ${variantTag(l.lines[(variant + 1) % l.lines.length], l.lines)}`
            : undefined
        }
        duel={
          v && l.challenge && l.challenge >= 10 ? () => play(true) : undefined
        }
      />
    )
  if (game >= 0)
    return (
      <div className="stack">
        {head}
        <Exercise
          item={games[game]}
          done={(a) => {
            alert(a.value)
            watch(-1)
          }}
        />
      </div>
    )
  const next = () => {
    result(undefined)
    if (index === l.activities.length - 1) {
      if (t.id === 'mindset') change('card')
      else finish()
    } else set(index + 1)
  }
  const card = stage === 'card' || (review && !v && t.id === 'mindset')
  const unitIdx = t.units.findIndex((x) => x.id === u.id)
  const lessonIdx = u.lessons.findIndex((x) => x.id === l.id)
  const priorPeers = v
    ? [
        ...t.units
          .slice(0, Math.max(0, unitIdx))
          .flatMap((unit) => unit.lessons.flatMap((les) => les.lines ?? [])),
        ...u.lessons
          .slice(0, Math.max(0, lessonIdx))
          .flatMap((les) => les.lines ?? []),
        ...(l.lines ?? []).slice(0, variant).map((line, j) => ({
          ...line,
          title: 'Biến ' + (j + 1),
        })),
      ]
    : []
  const drillPeers =
    priorPeers.length > 0
      ? priorPeers
      : (l.lines ?? []).map((line, j) => ({
          ...line,
          title: 'Biến ' + (j + 1),
        }))
  return (
    <div className="stack">
      {head}
      {v && !card ? (
        <>
          <div className="row">
            <h2>{l.title}</h2>
            {chain ? (
              <b>
                Thử thách {chain}/{list.length}
              </b>
            ) : l.lines!.length > 1 ? (
              <select value={variant} onChange={(e) => select(+e.target.value)}>
                {l.lines!.map((x, j) => (
                  <option key={x.id} value={j}>
                    Biến {j + 1} · {variantTag(x, l.lines!)}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
          <Drill
            key={v.id + chain}
            v={v}
            peers={drillPeers}
            drill={drill}
            setDrill={mode}
            full={!!chain}
            complete={(clean) => {
              if (!clean) miss(true)
              if (chain < list.length && !review) {
                step(chain + 1)
                mode(true)
              } else finish(3, missed || !clean)
            }}
          />
          {games?.map((x, i) => (
            <button key={i} onClick={() => watch(i)}>
              {x.prompt}
            </button>
          ))}
        </>
      ) : card ? (
        <FlashcardView
          front={l.activities[0].prompt}
          back={l.body}
          closed={stage === 'review'}
          flip={() => change('card')}
          finish={finish}
        />
      ) : stage === 'read' ? (
        <div className="panel stack narrow reading">
          <div className="eyebrow">
            <BookOpen size={17} /> {t.name}
          </div>
          <h1>{l.title}</h1>
          <div className="readingBlocks stack">
            {l.body
              .split(/\n+/)
              .map((line) => line.trim())
              .filter(Boolean)
              .map((line, k) => {
                const match = line.match(
                  /^(Nguyên tắc|Khi nào áp dụng|Cách thực hiện|Sai lầm hay gặp|Mẹo nhớ|Tư duy thực chiến|Điểm then chốt|Ý tưởng tấn công|Phòng thủ & Phòng ngừa|Cải thiện quân|Điểm yếu cần nhớ|Lưu ý thực chiến):\s*(.+)$/,
                )
                if (match)
                  return (
                    <div key={k} className="readingCallout">
                      <b>{match[1]}</b>
                      <p>{match[2]}</p>
                    </div>
                  )
                return <p key={k}>{line}</p>
              })}
          </div>
          <button className="primary" onClick={() => change('work')}>
            Thực hành ({l.activities.length} bài) <ArrowRight />
          </button>
        </div>
      ) : (
        <>
          <div className="row">
            <b>{l.title}</b>
            <small>
              {index + 1}/{l.activities.length}
            </small>
          </div>
          <Bar value={((index + 1) / l.activities.length) * 100} />
          {answer ? (
            <div
              className={
                answer.fen || a.fen
                  ? 'arena feedbackArena'
                  : 'narrow stack feedbackStage'
              }
            >
              {(answer.fen || a.fen) && <Replay a={a} answer={answer} />}
              <div className="stack feedbackStage">
                <div
                  className={
                    'panel stack feedbackCard ' + (answer.ok ? 'good' : 'bad')
                  }
                >
                  <div className="row feedbackHead">
                    <h2>{answer.ok ? 'Chính xác!' : 'Xem lại một chút'}</h2>
                    {answer.value && answer.value.length <= 18 && (
                      <span className="answerTag">{answer.value}</span>
                    )}
                  </div>
                  {answer.value && answer.value.length > 18 && (
                    <p className="answerText">Bạn chọn · {answer.value}</p>
                  )}
                  {!answer.ok && answer.expected && (
                    <b>Đáp án · {answer.expected}</b>
                  )}
                  <p>{a.explanation}</p>
                </div>
                <button
                  className="primary"
                  onClick={answer.ok ? next : () => result(undefined)}
                >
                  {answer.ok ? 'Tiếp tục' : 'Thử lại'}
                </button>
                {a.type === 'guess-move' && !answer.ok && (
                  <button onClick={next}>Đã xem lại</button>
                )}
              </div>
            </div>
          ) : (
            <Exercise
              key={index}
              item={a}
              done={(r) => {
                sound(r.ok)
                if (!r.ok) {
                  miss(true)
                  edit((d) => {
                    d.combo = 0
                  })
                }
                result(r)
              }}
              skip={next}
            />
          )}
        </>
      )}
      {spar && (
        <button className="center" onClick={() => play(true)}>
          <Swords size={18} /> Đấu thử từ thế cờ này
        </button>
      )}
    </div>
  )
}
