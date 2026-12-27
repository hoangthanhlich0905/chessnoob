import { FlowText } from './FlowText'
import { useReduced } from './StoryPlayer'
import { useLocation } from 'react-router-dom'
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { X, ArrowRight, ArrowLeft, MousePointerClick } from 'lucide-react'
import { useP } from '@shared/ui'
import { edit } from '@engine/storage.db'
import { help, tourStops } from '@content/guides/help'

const gap = 18,
  edge = 12,
  pad = 6
const within = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))

type Side = 'right' | 'left' | 'below' | 'above'
type Phase = 'panning' | 'framing' | 'shown' | 'leaving'
type Box = {
  x: number
  y: number
  w: number
  h: number
  top: number
  left: number
  side: Side
  pointer: number
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

type Viewport = {
  width: number
  height: number
  safeHeight: number
  tab: boolean
}

function getViewport(el: Element, tour: HTMLElement | null): Viewport {
  const width = tour?.clientWidth || window.innerWidth
  const height = tour?.clientHeight || window.innerHeight
  const tab = el.hasAttribute('data-tour-tab')
  let bottomInset = 0
  if (!tab && width <= 760) {
    const aside = document.querySelector<HTMLElement>('aside:not(.focus)')
    if (aside) {
      const ar = aside.getBoundingClientRect()
      if (ar.height > 0 && ar.top < height) {
        bottomInset = Math.max(0, height - ar.top)
      }
    }
  }
  return {
    width,
    height,
    safeHeight: Math.max(240, height - bottomInset),
    tab,
  }
}

// Compute ideal viewport scrollY for centering the target + card without mutating scroll.
function planScroll(
  el: Element,
  card: HTMLElement,
  tour: HTMLElement | null,
): number {
  const { width, safeHeight, tab } = getViewport(el, tour)
  if (tab) return window.scrollY
  const rect = el.getBoundingClientRect(),
    cw = card.offsetWidth || Math.min(390, width - 28)
  const w = rect.width + pad * 2,
    h = rect.height + pad * 2,
    x = rect.left - pad
  const side: Side =
    x + w + gap + cw <= width - edge
      ? 'right'
      : x - cw - gap >= edge
        ? 'left'
        : 'below'
  const availH =
    side === 'below'
      ? Math.max(140, safeHeight - 2 * edge - h - gap)
      : safeHeight - 2 * edge
  card.style.maxHeight = Math.min(safeHeight - 2 * edge, availH) + 'px'
  const ch = card.offsetHeight
  const y0 =
    side === 'below'
      ? Math.max(edge, (safeHeight - ch - gap - h) / 2)
      : Math.max(edge, (safeHeight - h) / 2 - 16)
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  return within(window.scrollY + rect.top - y0 - pad, 0, maxScroll)
}

// Measure final viewport coordinates of target + card after smooth scroll completes.
function measureBox(
  el: Element,
  card: HTMLElement,
  tour: HTMLElement | null,
): Box {
  const { width, safeHeight, tab } = getViewport(el, tour)
  const rect = el.getBoundingClientRect(),
    cw = card.offsetWidth || Math.min(390, width - 28)
  const w = rect.width + pad * 2,
    h = rect.height + pad * 2,
    x = rect.left - pad,
    y = rect.top - pad
  const bottom = tab && width <= 760
  const spaceBelow = safeHeight - (y + h + gap) - edge
  const spaceAbove = y - gap - edge
  const side: Side = bottom
    ? 'above'
    : x + w + gap + cw <= width - edge
      ? 'right'
      : x - cw - gap >= edge
        ? 'left'
        : spaceBelow < 180 && spaceAbove > spaceBelow
          ? 'above'
          : 'below'
  const availH =
    side === 'above'
      ? Math.max(140, spaceAbove)
      : side === 'below'
        ? Math.max(140, spaceBelow)
        : safeHeight - 2 * edge
  card.style.maxHeight = Math.min(safeHeight - 2 * edge, availH) + 'px'
  const ch = card.offsetHeight
  const left =
    side === 'right'
      ? x + w + gap
      : side === 'left'
        ? x - gap - cw
        : within(x + w / 2 - cw / 2, edge, Math.max(edge, width - cw - edge))
  const rawTop =
    side === 'above'
      ? y - gap - ch
      : side === 'below'
        ? y + h + gap
        : y + h / 2 - ch / 2
  const top = within(rawTop, edge, Math.max(edge, safeHeight - edge - ch))
  const pointer =
    side === 'below' || side === 'above'
      ? within(x + w / 2 - left, 24, Math.max(24, cw - 24))
      : within(y + h / 2 - top, 23, Math.max(23, ch - 23))
  return { x, y, w, h, left, top, side, pointer }
}

function animateScrollTo(
  getTargetY: () => number,
  onDone: () => void,
  reduced: boolean,
  minBeat = 0,
): () => void {
  const startY = window.scrollY
  const initialTarget = getTargetY()
  const initialDelta = initialTarget - startY
  if (reduced) {
    if (Math.abs(initialDelta) > 0.6)
      window.scrollTo({ top: initialTarget, behavior: 'instant' })
    onDone()
    return () => {}
  }
  if (Math.abs(initialDelta) <= 2) {
    if (minBeat <= 0) {
      onDone()
      return () => {}
    }
    const timer = window.setTimeout(onDone, minBeat)
    return () => window.clearTimeout(timer)
  }
  const duration = within(Math.abs(initialDelta) * 0.55 + 260, 320, 560)
  const started = performance.now()
  let raf = 0
  let cancelled = false
  const tick = (now: number) => {
    if (cancelled) return
    const progress = Math.min(1, (now - started) / duration)
    const liveTarget = getTargetY()
    window.scrollTo({
      top: startY + (liveTarget - startY) * easeInOutCubic(progress),
      behavior: 'instant',
    })
    if (progress < 1) {
      raf = requestAnimationFrame(tick)
    } else {
      onDone()
    }
  }
  raf = requestAnimationFrame(tick)
  return () => {
    cancelled = true
    cancelAnimationFrame(raf)
  }
}

export function Tour() {
  const n = within(useP().settings.tour, 0, tourStops.length - 1)
  const reduced = useReduced()
  const loc = useLocation()
  const step = tourStops[n]
  const settings = step.route === '/profile/settings'
  const viaProfile =
    settings && loc.pathname !== '/profile' && loc.pathname !== step.route
  const route = viaProfile ? '/profile' : step.route
  const name = viaProfile ? 'Hồ sơ' : step.name
  const gate = loc.pathname !== route
  const topic = gate ? 'tab-' + route : step.topic
  const target = gate
    ? route === '/profile/settings'
      ? '[data-guide="settings"]'
      : 'nav [data-tour-tab="' + route + '"]'
    : 'main [data-guide="' + step.topic + '"]'
  const previous = useRef<number | undefined>(undefined)
  const back = gate ? previous.current : n - 1
  const { title, meaning, action } = help[step.topic]
  const tourRef = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [box, measure] = useState<Box>()
  const [phase, setPhase] = useState<Phase>(reduced ? 'shown' : 'panning')
  const [animKey, setAnimKey] = useState(0)
  const [unavailable, timeout] = useState(false)
  const leaveTimer = useRef(0)
  const leavingRef = useRef(false)
  const lastPath = useRef<string | null>(null)

  function commitJump(index: number) {
    const end = index < 0 || index >= tourStops.length
    previous.current = n
    leavingRef.current = false
    edit((d) => {
      d.settings.tour = end ? -1 : index
    })
  }

  function jump(index: number) {
    const end = index < 0 || index >= tourStops.length
    if (leavingRef.current) {
      if (end) {
        window.clearTimeout(leaveTimer.current)
        commitJump(-1)
      }
      return
    }
    if (reduced) {
      commitJump(index)
      return
    }
    leavingRef.current = true
    setPhase('leaving')
    window.clearTimeout(leaveTimer.current)
    leaveTimer.current = window.setTimeout(
      () => commitJump(index),
      end ? 170 : 235,
    )
  }

  useEffect(() => () => window.clearTimeout(leaveTimer.current), [])

  useLayoutEffect(() => {
    document.documentElement.classList.add('guiding')
    document.body.classList.add('guiding')
    return () => {
      document.documentElement.classList.remove('guiding')
      document.body.classList.remove('guiding')
    }
  }, [])

  useLayoutEffect(() => {
    const routeChanged = lastPath.current !== loc.pathname
    lastPath.current = loc.pathname
    leavingRef.current = false
    window.clearTimeout(leaveTimer.current)

    const blocked = new Set<HTMLElement>()
    function release() {
      blocked.forEach((el) => (el.inert = false))
      blocked.clear()
    }
    function isolate(active?: Element) {
      release()
      for (const outer of document.querySelectorAll<HTMLElement>(
        'aside,main',
      )) {
        if (!active || !outer.contains(active)) {
          blocked.add(outer)
          continue
        }
        let node = active
        while (node !== outer && node.parentElement) {
          for (const sibling of node.parentElement.children)
            if (sibling !== node && sibling instanceof HTMLElement)
              blocked.add(sibling)
          node = node.parentElement
        }
      }
      blocked.forEach((el) => (el.inert = true))
    }

    isolate()
    timeout(false)
    if (!reduced) {
      setPhase('panning')
      measure(undefined)
    }

    const card = panel.current!,
      root = document.querySelector('main')!
    let current: Element | null = null,
      raf = 0,
      settled = false,
      choreoStarted = false,
      disposed = false
    let cancelScroll: () => void = () => {}
    let frameTimer = 0
    let routeWaitTimer = 0

    const wait = window.setTimeout(() => {
      if (!current) timeout(true)
    }, 4000)

    function snapTarget(el: Element) {
      if (el.hasAttribute('data-tour-tab')) return
      const idealY = planScroll(el, card, tourRef.current)
      if (Math.abs(idealY - window.scrollY) > 6) {
        window.scrollTo({ top: idealY, behavior: 'instant' })
      }
    }

    function realign() {
      if (disposed || !current || !settled) return
      snapTarget(current)
      const next = measureBox(current, card, tourRef.current)
      measure((prev) =>
        prev &&
        Object.entries(next).every(([k, v]) => prev[k as keyof Box] === v)
          ? prev
          : next,
      )
    }

    function beginChoreography(el: Element) {
      choreoStarted = true
      const startScroll = () => {
        if (disposed) return
        const minBeat = routeChanged ? 120 : 150
        cancelScroll = animateScrollTo(
          () => planScroll(el, card, tourRef.current),
          () => {
            if (disposed) return
            snapTarget(el)
            const locked = measureBox(el, card, tourRef.current)
            measure(locked)
            setAnimKey((k) => k + 1)
            if (reduced) {
              settled = true
              setPhase('shown')
              card.focus({ preventScroll: true })
              return
            }
            setPhase('framing')
            frameTimer = window.setTimeout(() => {
              if (disposed) return
              snapTarget(el)
              settled = true
              measure(measureBox(el, card, tourRef.current))
              setPhase('shown')
              card.focus({ preventScroll: true })
            }, 250)
          },
          reduced,
          minBeat,
        )
      }
      if (routeChanged && !reduced) {
        // Give the swiped-in page a moment to glide into view before locking on.
        routeWaitTimer = window.setTimeout(startScroll, 230)
      } else {
        startScroll()
      }
    }

    const probe = () => {
      if (disposed) return
      const el = document.querySelector<HTMLElement>(target)
      if (!el || !el.getBoundingClientRect().width) return
      if (el !== current) {
        if (current) sizes.unobserve(current)
        current = el
        if (gate) isolate(el)
        sizes.observe(el)
        timeout(false)
      }
      if (!choreoStarted) {
        beginChoreography(el)
      } else if (settled) {
        realign()
      }
    }

    function schedule() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(probe)
    }

    const sizes = new ResizeObserver(schedule),
      changes = new MutationObserver(schedule)
    sizes.observe(card)
    sizes.observe(root)
    changes.observe(root, { childList: true, subtree: true })
    probe()

    root.addEventListener('animationend', schedule)
    window.addEventListener('resize', schedule)
    window.addEventListener('scroll', schedule)
    window.visualViewport?.addEventListener('resize', schedule)

    function keyboard(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'Escape') jump(-1)
      else if (event.key === 'ArrowLeft' && back !== undefined && back >= 0)
        jump(back)
      else if (event.key === 'ArrowRight' && !gate) jump(n + 1)
      else if (event.key === 'Tab') {
        const buttons = Array.from(
          card.querySelectorAll<HTMLElement>('button:enabled'),
        )
        if (gate && current instanceof HTMLElement) buttons.push(current)
        const i = buttons.indexOf(document.activeElement as HTMLButtonElement)
        buttons[
          i === -1
            ? event.shiftKey
              ? buttons.length - 1
              : 0
            : (i + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length
        ]?.focus()
      } else return
      event.preventDefault()
    }
    window.addEventListener('keydown', keyboard)

    return () => {
      disposed = true
      cancelScroll()
      window.clearTimeout(wait)
      window.clearTimeout(frameTimer)
      window.clearTimeout(routeWaitTimer)
      cancelAnimationFrame(raf)
      release()
      sizes.disconnect()
      changes.disconnect()
      root.removeEventListener('animationend', schedule)
      window.removeEventListener('keydown', keyboard)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
      window.visualViewport?.removeEventListener('resize', schedule)
    }
  }, [n, loc.pathname, reduced])

  const liveCopy = phase === 'shown' || phase === 'leaving'
  const headingText = gate ? 'Chạm vào ' + name : title
  const titleWords = headingText.split(' ').length
  const bodyDelay = Math.min(420, 140 + Math.min(420, titleWords * 72) * 0.6)
  const tryItDelay = Math.min(
    980,
    Math.round(bodyDelay + Math.min(680, meaning.split(' ').length * 26)),
  )
  const perimeter = box ? Math.ceil(2 * (box.w + box.h)) : 400

  return (
    <div
      ref={tourRef}
      className={(gate ? 'tour switchTab' : 'tour') + ' phase-' + phase}
      role="dialog"
      aria-modal={!gate}
      aria-label="Hướng dẫn sử dụng"
      data-topic={topic}
      data-tour-phase={phase}
    >
      {box ? (
        <div
          key={'halo-' + animKey}
          className="halo"
          style={
            {
              top: box.y,
              left: box.x,
              width: box.w,
              height: box.h,
              '--perim': perimeter,
            } as CSSProperties
          }
        >
          <svg
            className="haloSvg"
            viewBox={`0 0 ${Math.max(1, Math.round(box.w))} ${Math.max(1, Math.round(box.h))}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect
              className="haloTrace"
              x="1.5"
              y="1.5"
              width={Math.max(1, Math.round(box.w) - 3)}
              height={Math.max(1, Math.round(box.h) - 3)}
              rx="12"
              ry="12"
            />
          </svg>
          <span className="corner tl" aria-hidden="true" />
          <span className="corner tr" aria-hidden="true" />
          <span className="corner bl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />
        </div>
      ) : (
        <div className="waiting" />
      )}
      <div
        ref={panel}
        tabIndex={-1}
        className={
          'tourCard ' +
          (box?.side ?? 'loading') +
          (phase === 'shown' ? ' cardShown' : '') +
          (phase === 'leaving' ? ' cardLeaving' : '')
        }
        style={
          box
            ? ({
                top: box.top,
                left: box.left,
                '--pointer': box.pointer + 'px',
              } as CSSProperties)
            : { visibility: unavailable ? 'visible' : 'hidden' }
        }
      >
        <div className="row coachTop">
          <span>
            {name} · {n + 1}/{tourStops.length}
          </span>
          <button className="bare" onClick={() => jump(-1)}>
            Bỏ qua <X size={15} />
          </button>
        </div>
        <div
          key={liveCopy ? 'live-' + animKey : 'prep-' + topic}
          className="coachBody"
          aria-live="polite"
        >
          <h2>
            <FlowText
              text={headingText}
              heading
              pace="tour"
              delay={liveCopy ? 60 : 0}
            />
          </h2>
          {gate ? (
            <p>
              <FlowText
                text={
                  route === '/profile/settings'
                    ? 'Mở mục Cài đặt đang được khoanh sáng để tiếp tục.'
                    : 'Chọn biểu tượng đang được khoanh sáng trên thanh điều hướng để tiếp tục.'
                }
                pace="tour"
                delay={liveCopy ? 240 : 0}
              />
            </p>
          ) : (
            <>
              <p>
                <FlowText
                  text={meaning}
                  pace="tour"
                  delay={liveCopy ? Math.round(bodyDelay) : 0}
                />
              </p>
              <p
                className="tryIt"
                style={
                  liveCopy
                    ? { animationDelay: Math.max(220, tryItDelay - 140) + 'ms' }
                    : undefined
                }
              >
                <FlowText
                  text={action}
                  pace="tour"
                  delay={liveCopy ? tryItDelay : 0}
                />
              </p>
            </>
          )}
        </div>
        <div className="row coachActions">
          <button
            className="bare"
            disabled={back === undefined || back < 0 || phase === 'leaving'}
            onClick={() => jump(back ?? -1)}
          >
            <ArrowLeft size={16} />
            Trước
          </button>
          {gate ? (
            <span className="tapHint">
              <MousePointerClick size={18} />
              {name}
            </span>
          ) : (
            <button
              className="primary"
              disabled={phase === 'leaving'}
              onClick={() => jump(n + 1)}
            >
              {n + 1 === tourStops.length ? 'Hoàn tất' : 'Tiếp theo'}
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

