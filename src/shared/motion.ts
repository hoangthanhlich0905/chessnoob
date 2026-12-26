const INTERACTIVE_SELECTOR = [
  'button:not(:disabled)',
  '.btn',
  '.line',
  '.stageRow',
  'nav a',
  'footer a',
  '.tabs a',
  '.tabs button',
  '.phases button',
  '.option',
  '.goals button',
  '.aimRow button',
  '.swatches button',
  'summary.line',
  '.weeklyTopic',
  '.stats a',
].join(',')

let installed = false

export function installTapFeedback() {
  if (installed || typeof document === 'undefined') return
  installed = true

  document.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return
      if (document.documentElement.dataset.reduced === 'true') return

      const raw = event.target
      if (!(raw instanceof Element)) return
      if (raw.closest('.board, cg-board')) return

      const target = raw.closest<HTMLElement>(INTERACTIVE_SELECTOR)
      if (!target || target.matches(':disabled')) return
      if (target.closest('.filmBars') || target.matches('.phases button')) return

      const rect = target.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const size = Math.min(520, Math.max(rect.width, rect.height) * 2.15)
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      const wave = document.createElement('span')
      wave.className = 'tapWave'
      wave.setAttribute('aria-hidden', 'true')
      wave.style.width = size + 'px'
      wave.style.height = size + 'px'
      wave.style.left = x - size / 2 + 'px'
      wave.style.top = y - size / 2 + 'px'

      // Limit stacked ripples during rapid tapping.
      const existing = target.querySelectorAll('.tapWave')
      if (existing.length >= 3) existing[0].remove()

      target.appendChild(wave)
      const cleanup = () => wave.remove()
      wave.addEventListener('animationend', cleanup, { once: true })
      window.setTimeout(cleanup, 560)
    },
    { passive: true },
  )
}
