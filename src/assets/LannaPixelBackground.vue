
<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)

// Naga pixel settings
const SIZE = 4.5
const PITCH = 5

// Pattern height limit
const MAX_HEIGHT = 0.3

// Pattern color: #808080 (Gray)
const COLOR = {
  r: 128,
  g: 128,
  b: 128
}

// Overall pattern opacity
const OPACITY = 0.4

const ab = Math.abs

// Motifs: 0 = empty, 1 = dim, 2 = bright

function wave(lx: number, ly: number): number {
  const y = Math.round(2 + 2 * Math.sin(lx * Math.PI / 4))
  return ly === y ? 2 : ly === 4 - y ? 1 : 0
}

function chev(lx: number, ly: number): number {
  const y = ab(lx - 4)
  return ly === y ? 2 : ly === 4 - y ? 1 : 0
}

function boxEye(m: number, ly: number): number {
  if (m > 8) return 0

  const c = Math.max(ab(m - 4), ab(ly - 4))

  return c === 4 ? 1 :
    c === 2 || c === 0 ? 2 : 0
}

function ros(m: number, ly: number): number {
  if (m > 10) return 0

  const ax = ab(m - 5)
  const ay = ab(ly - 5)

  if ((ax === 0 || ay === 0) && Math.max(ax, ay) <= 5) return 2
  if (ax === ay && ax <= 4) return 2
  if (ax === 5 && ay === 5) return 1

  if (
    (ax === 2 && ay === 1) ||
    (ax === 1 && ay === 2) ||
    (ax === 4 && ay === 2) ||
    (ax === 2 && ay === 4)
  ) return 1

  return 0
}

function plus(m: number, ly: number): number {
  if (m > 10) return 0

  const ax = ab(m - 5)
  const ay = ab(ly - 5)
  const mx = Math.max(ax, ay)

  if ((ax <= 1 || ay <= 1) && mx <= 5) {
    return (ax <= 1 && ay <= 1) || mx === 5 ? 2 : 1
  }

  if (ax === 3 && ay === 3) return 2
  if (ax === 4 && ay === 4) return 1

  return 0
}

// Motif combinations

type Motif = (lx: number, ly: number) => number

function alt(A: Motif, B: Motif): Motif {
  return (lx, ly) => {
    return lx < 12
      ? A(lx, ly)
      : B(lx - 12, ly)
  }
}

// Empty spacer
const G = [1, 1, () => 0] as const

type Band = readonly [number, number, Motif]

// Naga bands, listed bottom → top
const bands: Band[] = [
  [5, 8, wave],
  G,
  [11, 24, alt(ros, plus)],
  G,
  [5, 8, wave],
  G,
  [9, 10, boxEye],
  G,
  [5, 8, chev],
  G
]

// Deterministic pixel distribution

function hash(c: number, r: number): number {
  let h = Math.imul(
    c * 374761393 + r * 668265263,
    1274126177
  )

  h = (h ^ (h >>> 13)) >>> 0

  return h / 4294967296
}

// Canvas rendering

function draw(): void {
  const el = canvas.value
  if (!el) return

  const ctx = el.getContext('2d')
  if (!ctx) return

  const dpr = window.devicePixelRatio || 1
  const w = el.clientWidth
  const h = el.clientHeight

  el.width = Math.round(w * dpr)
  el.height = Math.round(h * dpr)

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  // Restrict pattern to bottom 30% of container
  const patternHeight = Math.min(h * MAX_HEIGHT, h)

  const R = Math.floor(patternHeight / PITCH)
  const cols = Math.ceil(w / PITCH)

  if (R <= 1 || cols === 0) return

  // Repeat bands until the available height is filled
  const rows: Array<{ band: Band; ly: number }> = []

  while (rows.length < R) {
    for (const band of bands) {
      for (let j = 0; j < band[0]; j++) {
        rows.push({ band, ly: j })
      }
    }
  }

  // Draw from bottom upward
  for (let r = 0; r < R; r++) {
    const t = r / (R - 1)

    // Fade brightness and pixel density upward
    const fade = Math.pow(1 - t, 1.15)
    const keep = Math.min(
      1,
      Math.pow(1 - t, 1.15) * 1.8
    )

    const row = rows[r]
    if (!row) continue

    const { band, ly } = row

    for (let c = 0; c < cols; c++) {
      const tone = band[2](c % band[1], ly)

      if (!tone || hash(c, r + PITCH * 97) > keep) continue

      const val = (
        (tone === 2 ? 66 : 44) +
        ((c + r) & 1 ? 6 : 0)
      ) * fade

      // Gray Naga pattern
      const alpha = Math.min(1, val / 90) * OPACITY

      ctx.fillStyle = `rgba(
        ${COLOR.r},
        ${COLOR.g},
        ${COLOR.b},
        ${alpha}
      )`

      ctx.fillRect(
        c * PITCH,
        h - (r + 1) * PITCH,
        SIZE,
        SIZE
      )
    }
  }
}

// Lifecycle

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  draw()

  resizeObserver = new ResizeObserver(draw)

  if (canvas.value) {
    resizeObserver.observe(canvas.value)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
})
</script>

<template>
  <canvas
    ref="canvas"
    class="lanna-pixel-background"
    aria-hidden="true"
  />
</template>

<style scoped>
.lanna-pixel-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}
</style>
