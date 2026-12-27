import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  X,
  FolderOpen,
  CircleHelp,
} from 'lucide-react'
import { createPortal } from 'react-dom'
import { useP } from '@shared/ui'
import { edit } from '@engine/storage.db'
import { FlowText } from './FlowText'
import { Artwork, Landscape } from './Artwork'
import { guideStory, welcomeStory, type Frame } from '@content/guides/stories'
export function useReduced() {
  return useP().settings.lowMotion
}
type StoryProps = {
  slides: Frame[]
  course?: string
  onSkip: () => void
  onDone: () => void
  recover?: () => void
  resume?: boolean
  replay?: boolean
}
// Printed covers replace only the welcome artwork. Courses retain their live diagrams.
const covers = ['knight', null, 'fork', null] as const

function WelcomeTitle({ frame }: { frame: Frame }) {
  const words = frame.title.split(' ')
  const split = frame.title.includes(',')
    ? words.findIndex((word) => word.endsWith(',')) + 1
    : 4
  return (
    <h1>
      {words.slice(0, split).join(' ')}{' '}
      <span className="storyAccent">{words.slice(split).join(' ')}.</span>
    </h1>
  )
}

export function StoryPlayer({
  slides,
  course,
  onDone,
  onSkip,
  recover,
  resume,
  replay,
}: StoryProps) {
  const [exit, depart] = useState<number>(),
    [i, select] = useState(0),
    [dir, setDir] = useState<1 | -1>(1),
    [switched, markSwitched] = useState(false),
    [paused, pause] = useState(false),
    [hidden, hide] = useState(document.hidden)
  const start = useRef<[number, number] | undefined>(undefined),
    stage = useRef<HTMLElement>(null),
    exitTimer = useRef<number>(0)
  const reduced = useReduced(),
    run = !paused && !hidden && !reduced
  const frame = slides[i],
    prevFrame = exit !== undefined ? slides[exit] : undefined,
    last = i === slides.length - 1
  function change(n: number) {
    if (n >= 0 && n < slides.length && n !== i) {
      window.clearTimeout(exitTimer.current)
      setDir(n > i ? 1 : -1)
      markSwitched(true)
      depart(reduced ? undefined : i)
      select(n)
      if (!reduced) {
        exitTimer.current = window.setTimeout(() => depart(undefined), 620)
      }
      stage.current?.closest('dialog')?.scrollTo({ top: 0, behavior: 'smooth' })
      if (!stage.current?.closest('dialog'))
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  useEffect(() => () => window.clearTimeout(exitTimer.current), [])
  useLayoutEffect(() => {
    stage.current?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    const visibility = () => hide(document.hidden)
    function key(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        change(i + (e.key === 'ArrowRight' ? 1 : -1))
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onSkip()
      } else if (e.code === 'Space' && e.target === stage.current && !reduced) {
        e.preventDefault()
        pause((x) => !x)
      }
    }
    document.addEventListener('visibilitychange', visibility)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('visibilitychange', visibility)
      document.removeEventListener('keydown', key)
    }
  }, [i, onSkip, reduced])
  const titleWords = frame.title.split(' ').length
  const titleInterval = Math.min(108, 680 / Math.max(1, titleWords))
  const titleLastStart = 170 + (titleWords - 1) * titleInterval
  const titleWordDur = i === 0 && !course ? 680 : 460
  const dotDelay = Math.round(titleLastStart + titleWordDur)
  const bodyDelay = Math.min(920, Math.round(titleLastStart + 260))
  return (
    <section
      className={
        'cinema ' +
        (course ? 'courseReel' : 'welcomeReel') +
        (i === 0 && !course ? ' titleFrame' : '') +
        (switched ? ' cinemaSwitched' : ' cinemaOpening')
      }
      aria-label={course ? 'Giới thiệu ' + course : 'Giới thiệu ChessNoob'}
      aria-roledescription="Trình chiếu"
      tabIndex={-1}
      ref={stage}
      data-moving={run}
      data-reduced={reduced}
      data-dir={dir > 0 ? 'next' : 'prev'}
      onTouchStart={(e) => {
        const t = e.touches[0]
        start.current =
          e.touches.length === 1 ? [t.clientX, t.clientY] : undefined
      }}
      onTouchEnd={(e) => {
        const t = e.changedTouches[0],
          s = start.current
        start.current = undefined
        if (!s) return
        const dx = t.clientX - s[0],
          dy = t.clientY - s[1]
        if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.8)
          change(i + (dx < 0 ? 1 : -1))
      }}
    >
      {course ? <Landscape /> : <div className="inkSky" aria-hidden="true" />}
      <div className="filmTop">
        <div className="filmLogo">
          <img src={import.meta.env.BASE_URL + 'seal.svg'} alt="" />
          <span>ChessNoob</span>
        </div>
        <button className="filmSkip" onClick={onSkip}>
          {replay ? 'Đóng' : 'Bỏ qua'} <X size={16} />
        </button>
      </div>
      <div className="filmStage">
        <div className="setArt">
          {[...(exit === undefined || reduced ? [] : [exit]), i].map(
            (index) => (
              <div
                key={index}
                className={
                  'reelLayer ' + (i === index ? 'arriving' : 'departing')
                }
                onAnimationEnd={(e) => {
                  if (
                    e.target === e.currentTarget &&
                    e.animationName.startsWith('irisOut')
                  ) {
                    window.clearTimeout(exitTimer.current)
                    depart(undefined)
                  }
                }}
              >
                {!course && covers[index] ? (
                  <img
                    className="storyPrint"
                    alt=""
                    src={
                      import.meta.env.BASE_URL +
                      'prints/' +
                      covers[index] +
                      '.webp'
                    }
                  />
                ) : (
                  <Artwork
                    art={slides[index].art}
                    run={run && index === i}
                    reduced={reduced}
                  />
                )}
              </div>
            ),
          )}
        </div>
        <div className="narration">
          <div className="captionDeck">
            {prevFrame && !reduced && (
              <div
                key={'ghost' + exit + '-' + i}
                className="caption captionGhost"
                aria-hidden="true"
              >
                <div className="rubric">
                  <i />
                  {course || prevFrame.kicker}
                </div>
                {course && (
                  <div className="chapterKicker">{prevFrame.kicker}</div>
                )}
                {course ? (
                  <h1>
                    {prevFrame.title}
                    {!/[?!.]$/.test(prevFrame.title) && <em>.</em>}
                  </h1>
                ) : (
                  <WelcomeTitle frame={prevFrame} />
                )}
                <p>{prevFrame.body}</p>
              </div>
            )}
            <div
              key={'copy' + i}
              className="caption captionLive"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="rubric">
                <i />
                <span>{course || frame.kicker}</span>
              </div>
              {course && <div className="chapterKicker">{frame.kicker}</div>}
              {course ? (
                <h1>
                  <FlowText text={frame.title} delay={170} heading />
                  {!/[?!.]$/.test(frame.title) && (
                    <em
                      key="dot"
                      className="titleDot"
                      style={{ animationDelay: dotDelay + 'ms' }}
                    >
                      .
                    </em>
                  )}
                </h1>
              ) : (
                <WelcomeTitle frame={frame} />
              )}
              <p>
                {course ? (
                  <FlowText text={frame.body} delay={bodyDelay} />
                ) : (
                  frame.body
                )}
              </p>
            </div>
          </div>
          <div key={'act' + i} className="filmActions">
            <button
              className="cinemaNext"
              onClick={() => (last ? onDone() : change(i + 1))}
            >
              {last
                ? replay
                  ? 'Hoàn tất'
                  : course
                    ? 'Vào học'
                    : 'Thiết lập kế hoạch'
                : i === 0 && !course
                  ? 'Khám phá'
                  : 'Tiếp theo'}
              <ArrowRight size={19} />
            </button>
            {!last && (i > 0 || (!course && !replay)) && (
              <button
                className="filmBack"
                onClick={() => (i ? change(i - 1) : onDone())}
              >
                {i > 0 ? (
                  <>
                    <ArrowLeft size={16} /> Quay lại
                  </>
                ) : (
                  <>
                    Thiết lập kế hoạch ngay <ArrowUpRight size={17} />
                  </>
                )}
              </button>
            )}
            {last && (
              <button className="filmBack" onClick={() => change(0)}>
                Xem lại
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="filmBottom">
        <div className="timeline">
          {reduced ? (
            <button
              className="playFilm"
              title="Bật chuyển động"
              aria-label="Bật chuyển động"
              onClick={() => {
                pause(false)
                edit((d) => {
                  d.settings.lowMotion = false
                  d.settings.allowMotion = true
                })
              }}
            >
              <Play fill="currentColor" size={15} />
            </button>
          ) : (
            <button
              className="playFilm"
              aria-label={
                paused ? 'Tiếp tục chuyển động' : 'Tạm dừng chuyển động'
              }
              title={paused ? 'Tiếp tục' : 'Tạm dừng'}
              onClick={() => pause(!paused)}
            >
              {paused ? (
                <Play fill="currentColor" size={15} />
              ) : (
                <Pause fill="currentColor" size={15} />
              )}
            </button>
          )}
          <div className="filmBars">
            {slides.map((s, j) => (
              <button
                key={j}
                onClick={() => change(j)}
                aria-label={'Cảnh ' + (j + 1) + ' · ' + s.title}
                aria-current={j === i ? 'step' : undefined}
                className={j <= i ? 'lit' : ''}
              >
                <span>
                  {i === j && !course && !last && !reduced && (
                    <b
                      key={i}
                      className="filmTime"
                      style={{
                        animationDuration:
                          typeof frame.art !== 'string' && frame.art.changeSide
                            ? '10.8s'
                            : '8.8s',
                      }}
                      onAnimationEnd={() => {
                        if (!paused) change(i + 1)
                      }}
                    />
                  )}
                  {i === j && (course || last) && !reduced && (
                    <b key={'c' + i} className="courseTime" />
                  )}
                </span>
              </button>
            ))}
          </div>
          <span className="frameNumber">
            {String(i + 1).padStart(2, '0')} /{' '}
            {String(slides.length).padStart(2, '0')}
          </span>
        </div>
        {!course && (
          <div className="byline">
            Được làm bởi <strong>Hoàng The Elegant</strong>.
          </div>
        )}
        {recover && (
          <button className="filmRestore" onClick={recover}>
            <FolderOpen size={16} />
            {resume ? 'Tiếp tục lộ trình của tôi' : 'Tôi đã có bản sao lưu'}
          </button>
        )}
        {course && <span className="courseHint">Giới thiệu học phần</span>}
      </div>
    </section>
  )
}
export function IntroReplay({ close }: { close: () => void }) {
  return (
    <StoryPlayer slides={welcomeStory} replay onSkip={close} onDone={close} />
  )
}
export function CourseIntro({
  id,
  name,
  close,
  replay = false,
}: {
  id: string
  name: string
  close: () => void
  replay?: boolean
}) {
  return (
    <StoryPlayer
      course={name}
      slides={guideStory(id)}
      replay={replay}
      onSkip={close}
      onDone={close}
    />
  )
}
export function Modal({
  children,
  close,
  label,
  full = false,
}: {
  children: ReactNode
  close: () => void
  label: string
  full?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!,
      prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    el.showModal()
    return () => {
      el.close()
      document.body.style.overflow = prev
    }
  }, [])
  return createPortal(
    <dialog
      className={'helpModal ' + (full ? 'fullModal' : '')}
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      {children}
    </dialog>,
    document.body,
  )
}
export function CourseHelp({ id, name }: { id: string; name: string }) {
  const [open, toggle] = useState(false),
    close = () => toggle(false)
  if (!guideStory(id).length) return null
  return (
    <>
      <button
        className="helpBtn courseHelp"
        aria-haspopup="dialog"
        aria-label={'Giới thiệu · ' + name}
        title="Học phần này để làm gì?"
        onClick={() => toggle(true)}
      >
        <CircleHelp size={19} />
      </button>
      {open && (
        <Modal full close={close} label={'Giới thiệu · ' + name}>
          <CourseIntro id={id} name={name} close={close} replay />
        </Modal>
      )}
    </>
  )
}
