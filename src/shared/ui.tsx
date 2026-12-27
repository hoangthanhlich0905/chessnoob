import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Check, ArrowRight, X } from 'lucide-react'
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import type { Track, Source, UnitDefinition } from '@models/track.types'
import { subscribe, read } from '@engine/storage.db'
import { missing } from '@engine/unlock.engine'
import { sources } from '@engine/catalog'

export const Catalog = createContext<Track[]>([])
export const useP = () => useSyncExternalStore(subscribe, read)
export const useTs = () => useContext(Catalog)
export const allLessons = (ts: Track[]) => sources(ts).map((x) => x.lesson)
export const levels = ['Mới bắt đầu', 'Đã làm quen', 'Vững vàng', 'Tinh thông']
export const colorName = (s?: string) =>
  s === 'white' ? 'Bên Trắng' : 'Bên Đen'
export function Bar({ value }: { value: number }) {
  return (
    <div className="meter">
      <div style={{ width: value + '%' }} />
    </div>
  )
}
export function Back({
  to,
  label = 'Quay lại',
}: {
  to: string
  label?: string
}) {
  return (
    <Link className="back" to={to}>
      <ChevronLeft size={19} />
      {label}
    </Link>
  )
}
export function Pop({
  title,
  close,
  children,
}: {
  title: string
  close: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const opener = useRef(
    typeof document !== 'undefined' ? document.activeElement : null,
  )
  useLayoutEffect(() => {
    const overlay = ref.current
    if (!overlay?.contains(document.activeElement)) {
      overlay
        ?.querySelector<HTMLElement>('.dialog')
        ?.focus({ preventScroll: true })
    }
    const previous = opener.current
    return () => {
      if (previous instanceof HTMLElement && previous.isConnected) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' && e.key !== 'Tab') return
      const overlays = document.querySelectorAll('body > .overlay')
      if (overlays[overlays.length - 1] !== ref.current) return
      if (e.key === 'Tab') {
        const controls = Array.from(
          ref.current!.querySelectorAll<HTMLElement>(
            'button:enabled, input:enabled, select:enabled, textarea:enabled, a[href], summary, [tabindex="0"]',
          ),
        ).filter(
          (control) =>
            control.getClientRects().length > 0 && control.tabIndex >= 0,
        )
        const edge = e.shiftKey ? controls[0] : controls.at(-1)
        if (
          document.activeElement === edge ||
          !ref.current?.contains(document.activeElement) ||
          (e.shiftKey &&
            !controls.includes(document.activeElement as HTMLElement))
        ) {
          e.preventDefault()
          const destination = e.shiftKey ? controls.at(-1) : controls[0]
          destination?.focus()
        }
        return
      }
      e.stopPropagation()
      close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])
  const node = (
    <div ref={ref} className="overlay" onClick={close}>
      <div
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-label={title}
        className="dialog panel stack"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="row dialogHead">
          <h2>{title}</h2>
          <button
            type="button"
            className="icon"
            aria-label="Đóng"
            onClick={close}
          >
            <X />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
  return typeof document !== 'undefined'
    ? createPortal(node, document.body)
    : node
}
export const path = (s: Source) => '/lesson/' + s.lesson.id
export function Finish({
  s,
  back,
  review = false,
  duel,
  nextVariant,
  nextVariantLabel,
}: {
  s: Source
  back?: string
  review?: boolean
  duel?: () => void
  nextVariant?: () => void
  nextVariantLabel?: string
}) {
  const p = useP(),
    ts = useTs(),
    n = useNavigate(),
    list = sources([s.track]),
    next = list[list.findIndex((x) => x.lesson === s.lesson) + 1]
  return (
    <div className="panel result stack">
      <div className="medal">
        <Check size={38} />
      </div>
      <h1>
        {s.lesson.lines ? 'Đã hoàn thành biến cờ!' : 'Hoàn thành bài học!'}
      </h1>
      {s.lesson.lines && <p>{s.lesson.body}</p>}
      <p>
        {s.lesson.title} · {levels[p.mastery[s.lesson.id] || 0]}
      </p>
      {p.combo > 0 && (
        <b>
          +{p.combo >= 6 ? 30 : p.combo >= 3 ? 20 : 10} XP{' '}
          {p.combo >= 3 ? '· Chuỗi đúng ×' + (p.combo >= 6 ? 3 : 2) : ''}
        </b>
      )}
      {nextVariant && (
        <button onClick={nextVariant}>
          {nextVariantLabel ?? 'Học biến khác trong bài'}
        </button>
      )}
      {duel && (
        <button className="primary" onClick={duel}>
          Đấu ván thử thách cuối
        </button>
      )}
      {next &&
        !back &&
        !review &&
        !missing(p, ts, next.track, next.unit).length && (
          <button className="primary" onClick={() => n(path(next))}>
            Bài tiếp theo <ArrowRight />
          </button>
        )}
      <Link
        className="btn"
        to={back ?? (review ? '/review' : '/track/' + s.track.id)}
      >
        {back ? 'Quay về báo cáo' : review ? 'Về ôn tập' : 'Về học phần'}
      </Link>
    </div>
  )
}
export function Locked({ t, u }: { t: Track; u?: UnitDefinition }) {
  const p = useP(),
    ts = useTs(),
    list = missing(p, ts, t, u)
  return (
    <div className="stack">
      <p>
        {t.side
          ? 'Hoàn thành chương khai cuộc trước để tự động mở khóa.'
          : list.some((x) => x.or)
            ? 'Hoàn thành một trong các điều kiện sau.'
            : 'Hoàn thành các điều kiện sau hoặc thi vượt cấp.'}
      </p>
      {list.map((x, i) => (
        <Link
          className="line"
          key={i}
          to={'/track/' + x.track.id + '?unit=' + x.id}
        >
          <div className="grow">
            <b>{x.name}</b>
            <Bar value={x.have} />
            <small>
              {x.have}% · Cần đạt {x.need}%
            </small>
          </div>
          <ChevronRight />
        </Link>
      ))}
      {!t.side && (
        <>
          <Link className="btn primary" to={'/exam/bypass/' + (u?.id ?? t.id)}>
            Thi vượt cấp · 8 câu
          </Link>
          <small>Cần đúng ít nhất 80% để mở khóa.</small>
        </>
      )}
    </div>
  )
}
