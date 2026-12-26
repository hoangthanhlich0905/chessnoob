import { FlowText } from './FlowText'
import { useLocation } from 'react-router-dom'
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { X, ArrowRight, ArrowLeft, MousePointerClick } from 'lucide-react'
import { useP } from '@shared/ui'
import { edit } from '@engine/storage.db'
import { help, tourStops } from '@content/guides/help'

const gap = 18,
  edge = 12,
  pad = 5
const within = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))
type Box = {
  x: number
  y: number
  w: number
  h: number
  top: number
  left: number
  side: 'right' | 'left' | 'below' | 'above'
  pointer: number
}

// Measure the real control after scrolling. Extra space below main lets the last
// control move clear of the bottom navigation, even on a short phone screen.
function align(el: Element, card: HTMLElement): Box {
  const width = window.innerWidth,
    height = window.innerHeight
  const rect = el.getBoundingClientRect(),
    cw = card.offsetWidth
  const w = rect.width + pad * 2,
    h = rect.height + pad * 2,
    x = rect.left - pad
  const tab = el.hasAttribute('data-tour-tab')
  const bottom = tab && window.innerWidth <= 760
  const side = bottom
    ? 'above'
    : x + w + gap + cw <= width - edge
      ? 'right'
      : x - cw - gap >= edge
        ? 'left'
        : 'below'
  const maxH = bottom
    ? rect.top - pad - gap - edge
    : height - 2 * edge - (side === 'below' ? h + gap : 0)
  card.style.maxHeight = Math.max(0, maxH) + 'px'
  const ch = card.offsetHeight
  const y0 =
    side === 'below'
      ? Math.max(edge, (height - ch - gap - h) / 2)
      : Math.max(edge, (height - h) / 2 - 24)
  const scroll = window.scrollY + rect.top - y0 - pad
  if (!tab && Math.abs(window.scrollY - Math.max(0, scroll)) > 0.6)
    window.scrollTo({ top: Math.max(0, scroll), behavior: 'instant' })
  const y = el.getBoundingClientRect().top - pad
  const left =
    side === 'right'
      ? x + w + gap
      : side === 'left'
        ? x - gap - cw
        : within(x + w / 2 - cw / 2, edge, width - cw - edge)
  const top =
    side === 'above'
      ? y - gap - ch
      : side === 'below'
        ? y + h + gap
        : within(y + h / 2 - ch / 2, edge, height - ch - edge)
  const pointer =
    side === 'below' || side === 'above'
      ? within(x + w / 2 - left, 24, cw - 24)
      : within(y + h / 2 - top, 23, ch - 23)
  return { x, y, w, h, left, top, side, pointer }
}

export function Tour() {
  const n = within(useP().settings.tour, 0, tourStops.length - 1)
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
  const panel = useRef<HTMLDivElement>(null),
    [box, measure] = useState<Box>(),
    [unavailable, timeout] = useState(false)
  function jump(index: number) {
    const end = index < 0 || index >= tourStops.length
    previous.current = n
    edit((d) => {
      d.settings.tour = end ? -1 : index
    })
  }
  useLayoutEffect(() => {
    document.body.classList.add('guiding')
    return () => {
      document.body.classList.remove('guiding')
    }
  }, [])
  useLayoutEffect(() => {
    // Keep the same halo and card mounted while moving between controls.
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
    const card = panel.current!,
      root = document.querySelector('main')!
    let current: Element | null = null,
      raf = 0
    const wait = window.setTimeout(() => {
      if (!current) timeout(true)
    }, 4000)
    const update = () => {
      const el = document.querySelector<HTMLElement>(target)
      if (!el || !el.getBoundingClientRect().width) return
      if (el !== current) {
        if (current) sizes.unobserve(current)
        current = el
        if (gate) isolate(el)
        sizes.observe(el)
        timeout(false)
      }
      const next = align(el, card)
      measure((prev) =>
        prev &&
        Object.entries(next).every(([k, v]) => prev[k as keyof Box] === v)
          ? prev
          : next,
      )
    }
    function schedule() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    const sizes = new ResizeObserver(schedule),
      changes = new MutationObserver(schedule)
    sizes.observe(card)
    sizes.observe(root)
    changes.observe(root, { childList: true, subtree: true })
    update()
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
    card.focus({ preventScroll: true })
    return () => {
      release()
      clearTimeout(wait)
      cancelAnimationFrame(raf)
      sizes.disconnect()
      changes.disconnect()
      window.removeEventListener('keydown', keyboard)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
      window.visualViewport?.removeEventListener('resize', schedule)
    }
  }, [n, loc.pathname])
  return (
    <div
      className={gate ? 'tour switchTab' : 'tour'}
      role="dialog"
      aria-modal={!gate}
      aria-label="Hướng dẫn sử dụng"
      data-topic={topic}
    >
      {box ? (
        <div
          className="halo"
          style={{ top: box.y, left: box.x, width: box.w, height: box.h }}
        />
      ) : (
        <div className="waiting" />
      )}
      <div
        ref={panel}
        tabIndex={-1}
        className={'tourCard ' + (box?.side ?? 'loading')}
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
        <div key={topic} className="coachBody" aria-live="polite">
          <h2>
            <FlowText
              text={gate ? 'Chạm vào ' + name : title}
              heading
              delay={110}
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
                delay={380}
              />
            </p>
          ) : (
            <>
              <p>
                <FlowText text={meaning} delay={310} />
              </p>
              <p className="tryIt">
                <FlowText text={action} delay={740} />
              </p>
            </>
          )}
        </div>
        <div className="row coachActions">
          <button
            className="bare"
            disabled={back === undefined || back < 0}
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
            <button className="primary" onClick={() => jump(n + 1)}>
              {n + 1 === tourStops.length ? 'Hoàn tất' : 'Tiếp theo'}
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
