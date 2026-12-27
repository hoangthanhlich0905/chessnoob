import { Help } from '../welcome/Help'
import { Link, useParams } from 'react-router-dom'
import { useP, useTs, path, Bar } from '@shared/ui'
import { sources } from '@engine/catalog'
import { due, daily, freeze, day } from '@engine/fsrs.engine'
import { edit } from '@engine/storage.db'
import { ChevronRight, Layers, Pause, Play } from 'lucide-react'
export default function Review() {
  const p = useP(),
    ts = useTs(),
    mode = useParams().side ?? 'all',
    ss = sources(ts)
  function matches(x: (typeof ss)[number]) {
    return (
      mode === 'all' ||
      mode === x.track.side ||
      (mode === 'cards' && x.track.id === 'mindset') ||
      (mode === 'practice' && !x.track.side && x.track.id !== 'mindset') ||
      (mode === 'hard' && p.cards[x.lesson.id].misses >= 3)
    )
  }
  const pool = ss.filter((x) => p.cards[x.lesson.id] && matches(x))
  const byId = new Map(pool.map((x) => [x.lesson.id, x]))
  const list = due(p)
    .map((k) => byId.get(k))
    .filter((x) => x !== undefined)
  const when = (x: (typeof ss)[number]) => +p.cards[x.lesson.id].card.due
  const next = pool
    .filter((x) => when(x) > Date.now())
    .sort((a, b) => when(a) - when(b))[0]
  const n = daily(p).reviews,
    queue = list.slice(0, Math.max(0, p.settings.limit - n))
  return (
    <div className="narrow stack reviewPage">
      <div className="illustratedBanner reviewIntro">
        <div className="overline">
          <Layers size={16} /> Ôn tập hôm nay
        </div>
        <h2 className="withHelp">
          {p.settings.freeze ? 'Đang tạm nghỉ' : queue.length + ' bài đến hạn'}
          <Help topic="review" />
        </h2>
        <small>
          Đã ôn {n}/{p.settings.limit} lượt hôm nay
        </small>
        <Bar value={Math.min(100, (100 * n) / p.settings.limit)} />
        <button className="bannerAction" onClick={() => edit(freeze)}>
          {p.settings.freeze ? <Play size={15} /> : <Pause size={15} />}
          {p.settings.freeze ? 'Tiếp tục lịch ôn' : 'Tạm nghỉ ôn tập'}
        </button>
      </div>
      <div className="tabs wrap" data-guide="review">
        {Object.entries({
          all: 'Tất cả',
          white: 'Trắng',
          black: 'Đen',
          cards: 'Lý thuyết',
          practice: 'Thực hành',
          hard: 'Hay sai',
        }).map(([k, v]) => (
          <Link
            key={k}
            to={'/review/' + k}
            aria-current={k === mode ? 'page' : undefined}
            className={k === mode ? 'active' : ''}
          >
            {v}
          </Link>
        ))}
      </div>
      {queue.map((s) => (
        <Link className="line" key={s.lesson.id} to={path(s) + '?review=1'}>
          <div className="grow">
            {s.lesson.title}
            <small>{s.track.name}</small>
          </div>
          <ChevronRight />
        </Link>
      ))}
      {!queue.length && (
        <div className="panel emptyReview">
          <img alt="" src={import.meta.env.BASE_URL + 'prints/tea.webp'} />
          <p>
            {n >= p.settings.limit
              ? 'Bạn đã đạt giới hạn hôm nay.'
              : p.settings.freeze
                ? 'Lịch ôn sẽ được dời khi bạn tiếp tục.'
                : next
                  ? 'Lần ôn tiếp theo · ' +
                    day(p.cards[next.lesson.id].card.due) +
                    ' · ' +
                    next.lesson.title
                  : 'Chưa có bài đến hạn. Hoàn thành một bài để bắt đầu lịch ôn.'}
          </p>
        </div>
      )}
    </div>
  )
}
