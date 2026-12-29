// Momentum scrolling for mouse wheel and trackpad. Touch stays native.
const GLIDE = 0.05
const SPEED = 0.9

export function createSmoothScroll() {
  let target = 0
  let mid = 0
  let pos = 0
  let raf = 0
  let last = 0
  let paused = false

  const locked = () => document.body.style.overflow === 'hidden'

  const cancel = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }

  // Two easing stages: gentle start and gentle stop
  const frame = (now: number) => {
    if (locked()) return cancel()
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.05))
    const k = 1 - Math.exp(-dt / GLIDE)
    last = now
    mid += (target - mid) * k
    pos += (mid - pos) * k
    const done = Math.abs(target - pos) < 0.5 && Math.abs(target - mid) < 0.5
    window.scrollTo({ top: done ? target : pos, behavior: 'instant' })
    raf = done ? 0 : requestAnimationFrame(frame)
  }

  const onWheel = (e: WheelEvent) => {
    if (paused || e.defaultPrevented) return
    // Leave zoom, sideways swipes and inner scroll areas to the browser
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    if (e.target instanceof Element && e.target.closest('[data-lenis-prevent]')) return
    if (locked()) return

    e.preventDefault()
    if (!raf) target = mid = pos = window.scrollY
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1
    const max = document.documentElement.scrollHeight - document.documentElement.clientHeight
    target = Math.max(0, Math.min(max, target + e.deltaY * unit * SPEED))
    if (!raf) {
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
  }

  const events = ['pointerdown', 'keydown', 'touchstart']
  window.addEventListener('wheel', onWheel, { passive: false })
  events.forEach((t) => window.addEventListener(t, cancel))

  return {
    stop() {
      paused = true
      cancel()
    },
    start() {
      paused = false
    },
    destroy() {
      cancel()
      window.removeEventListener('wheel', onWheel)
      events.forEach((t) => window.removeEventListener(t, cancel))
    },
  }
}