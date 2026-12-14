<script setup>
/**
 * <AsciiKoiPond /> — animated, layered ASCII koi pond background.
 * Needs: Vue 3 + Tailwind (v3.1+ or v4). Engine lives in ../lib/koiPond.js
 *
 * Props
 *   fontSize     glyph size in px. Bigger = fewer cells = faster + chunkier (default 12)
 *   fps          frame cap (default 24)
 *   animate      false = render one still frame (also forced by prefers-reduced-motion)
 *   interactive  moving the pointer over the pond makes ripples (default true)
 *   dim          0–1 black scrim on top of the pond, for text legibility (default 0)
 *   seed         changes pad tones, noise and koi swimming pattern (default 7)
 *
 * Slot: content rendered above the pond.
 * Exposed: toText() -> plain ASCII snapshot, ripple(x, y) in px.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { createKoiPond } from '../lib/koiPond'

const props = defineProps({
  fontSize: { type: Number, default: 12 },
  fps: { type: Number, default: 24 },
  animate: { type: Boolean, default: true },
  interactive: { type: Boolean, default: true },
  dim: { type: Number, default: 0 },
  seed: { type: Number, default: 7 },
})

const stage = ref(null)
const canvas = ref(null)

let pond = null
let resizeObs = null
let visibleObs = null
let reduceMq = null
let onScreen = true
let lastRipple = { x: -999, y: -999, t: 0 }
const RIPPLE_COOLDOWN = 700
let lastRippleTime = 0

const shouldRun = () =>
  props.animate && onScreen && !document.hidden

function sync() {
  if (!pond) return
  if (shouldRun()) pond.start()
  else {
    pond.stop()
    pond.render()
  }
}

function build() {
  pond?.destroy()
  pond = createKoiPond(canvas.value, { fontSize: props.fontSize, fps: props.fps, seed: props.seed })
  const r = stage.value.getBoundingClientRect()
  pond.resize(r.width, r.height, window.devicePixelRatio || 1)
  sync()
}

function onPointerClick(e) {
  if (!props.interactive || !pond || !onScreen || !stage.value) return

  const r = stage.value.getBoundingClientRect()
  const x = e.clientX - r.left
  const y = e.clientY - r.top

  if (x < 0 || y < 0 || x > r.width || y > r.height) return

  const now = performance.now()

  if (now - lastRippleTime < RIPPLE_COOLDOWN) return

  lastRippleTime = now
  pond.ripple(x, y, 0.9)
}

onMounted(() => {
  reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)')
  build()

  resizeObs = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect
    if (width && height) {
      pond.resize(width, height, window.devicePixelRatio || 1)
      sync()
    }
  })
  resizeObs.observe(stage.value)

  visibleObs = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    sync()
  })
  visibleObs.observe(stage.value)
  document.addEventListener('click', onPointerClick, true)
  document.addEventListener('visibilitychange', sync)
  reduceMq.addEventListener('change', sync)
})

onBeforeUnmount(() => {
  pond?.destroy()
  resizeObs?.disconnect()
  visibleObs?.disconnect()
  document.removeEventListener('click', onPointerClick, true)
  document.removeEventListener('visibilitychange', sync)
  reduceMq?.removeEventListener('change', sync)
})

watch(() => [props.fontSize, props.seed], build)
watch(() => props.fps, (v) => pond?.setFps(v))
watch(() => props.animate, sync)

defineExpose({
  toText: () => pond?.toText() ?? '',
  ripple: (x, y) => pond?.ripple(x, y),
})
</script>

<template>
  <!-- Outer grid: your classes land here (fixed / absolute / h-* / min-h-* / rounded-*). -->
  <div class="grid h-full w-full">
    <div
      ref="stage"
      @click="onPointerClick"
      class="relative isolate h-full w-full min-h-0 overflow-hidden rounded-[inherit] bg-[#040909]"
    >
      <canvas ref="canvas" aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full" />
      <div v-if="dim > 0" class="pointer-events-none absolute inset-0 bg-black" :style="{ opacity: dim }" />
      <div v-if="$slots.default" class="relative z-10"><slot /></div>
    </div>
  </div>
</template>
