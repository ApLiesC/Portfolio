/**
 * koiPond.js — layered ASCII koi pond renderer (framework-agnostic).
 *
 * Every frame is composited from seven layers, bottom to top:
 *   1. ground   – silty pond bed
 *   2. koi      – six fish with spines, fins, tails and patterns
 *   3. water    – depth tint + dark tree reflections with wavy rims
 *   4. waves    – ambient crests + expanding ripple rings
 *   5. pads     – lily pads (notch, veins, blemishes, bobbing)
 *   6. lighting – vignette, shaft, caustics, glints (multiplies everything below)
 *   7. plants   – marsh foliage + duckweed (self-lit with the same light field)
 *
 * Each layer writes into one shared character grid (char code + rgb per cell).
 * The grid is painted to a <canvas> with colour-batched fillText calls.
 */

const BG = [4, 9, 9]
const ASPECT = 1.5 // aspect ratio of the reference scene (w / h)
const GLYPH = Array.from({ length: 128 }, (_, i) => String.fromCharCode(i))
const code = (s) => s.charCodeAt(0)

const KOI_RAMP = ':=+*#%@'
const PAD_RAMP = '.:;+=*#%'
const TAIL_RAMP = '.:;=+'

// ---------------------------------------------------------------- math ----
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
const lerp = (a, b, t) => a + (b - a) * t
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const lum = (r, g, b) => (0.299 * r + 0.587 * g + 0.114 * b) / 255
const ramp = (str, v) => str.charCodeAt(clamp((v * str.length) | 0, 0, str.length - 1))

function mulberry32(a) {
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash2(ix, iy, s) {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(s, 2246822519)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

function vnoise(x, y, s) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const u = fx * fx * (3 - 2 * fx)
  const v = fy * fy * (3 - 2 * fy)
  const a = hash2(ix, iy, s)
  const b = hash2(ix + 1, iy, s)
  const c = hash2(ix, iy + 1, s)
  const d = hash2(ix + 1, iy + 1, s)
  return lerp(lerp(a, b, u), lerp(c, d, u), v)
}

function fbm(x, y, s, oct = 3) {
  let amp = 0.5
  let f = 1
  let sum = 0
  for (let i = 0; i < oct; i++) {
    sum += amp * vnoise(x * f, y * f, s + i * 17)
    f *= 2
    amp *= 0.5
  }
  return sum / (1 - Math.pow(0.5, oct))
}

// ------------------------------------------------------- scene content ----
// Lily pads: [x / sceneW, y / sceneH, radius / sceneW] — traced from the reference.
const PAD_SRC = [
  [0.175, 0.271, 0.048], [0.281, 0.273, 0.047], [0.245, 0.398, 0.046],
  [0.372, 0.437, 0.048], [0.435, 0.547, 0.046], [0.491, 0.227, 0.037],
  [0.562, 0.184, 0.032], [0.516, 0.114, 0.046], [0.595, 0.033, 0.063],
  [0.458, 0.039, 0.037], [0.541, 0.352, 0.056], [0.554, 0.48, 0.037],
  [0.662, 0.237, 0.049], [0.722, 0.117, 0.048], [0.774, 0.033, 0.041],
  [0.826, 0.112, 0.037], [0.852, 0.028, 0.037], [0.937, 0.045, 0.048],
  [0.923, 0.156, 0.052], [0.818, 0.299, 0.041], [0.699, 0.363, 0.034],
  [0.748, 0.329, 0.034], [0.647, 0.43, 0.041], [0.733, 0.458, 0.048],
  [0.926, 0.547, 0.031], [0.83, 0.614, 0.045], [0.986, 0.167, 0.019],
]

// Marsh plants: [x, y, rx (of sceneW), ry (of sceneH), seed, density]
const PLANT_SRC = [
  [0.067, 0.325, 0.046, 0.095, 3, 1.0],
  [0.986, 0.19, 0.022, 0.07, 8, 0.8],
  [0.995, 0.8, 0.028, 0.11, 5, 0.9],
  [0.0, 0.93, 0.06, 0.12, 11, 0.5],
]

// Koi: head position + heading are taken from the reference photo (units of sceneW).
const KOI_SRC = [
  { x: 0.305, y: 0.287, theta: 1.95, len: 0.244, w: 0.046, speed: 0.011, base: [222, 148, 58], acc: [246, 200, 116], thr: 0.6 }, // golden
  { x: 0.405, y: 0.426, theta: -0.93, len: 0.294, w: 0.054, speed: 0.014, base: [242, 234, 216], acc: [228, 62, 28], thr: 0.5 }, // kohaku
  { x: 0.647, y: 0.361, theta: -0.315, len: 0.223, w: 0.042, speed: 0.012, base: [148, 138, 72], acc: [196, 182, 102], thr: 0.55 }, // olive ogon
  { x: 0.807, y: 0.316, theta: -0.576, len: 0.253, w: 0.044, speed: 0.013, base: [238, 208, 152], acc: [252, 238, 204], thr: 0.55 }, // cream
  { x: 1.08, y: 0.36, theta: 0.3, len: 0.2, w: 0.04, speed: 0.01, base: [226, 58, 26], acc: [244, 112, 62], thr: 0.6 }, // red, off-edge
  { x: 0.56, y: 0.325, theta: -0.05, len: 0.2, w: 0.038, speed: 0.009, base: [232, 70, 32], acc: [250, 226, 202], thr: 0.62 }, // red, under pads
]

function koiWidth(u) {
  if (u < 0.1) return 0.55 * Math.sqrt(u / 0.1)
  if (u < 0.36) return 0.55 + 0.45 * smooth(0.1, 0.36, u)
  if (u < 0.8) return 1 - 0.78 * smooth(0.5, 0.8, u)
  return 0.2
}
function tailW(u) {
  const k = (u - 0.8) / 0.2
  return 0.2 + 0.85 * Math.sin(Math.min(k * 1.3, 1) * Math.PI * 0.5) * (1 - 0.55 * k * k)
}

// -------------------------------------------------------------- engine ----
const STYLE = new Array(32768)
function styleFor(key) {
  return (STYLE[key] ||= `rgb(${((key >> 10) << 3) | 4},${(((key >> 5) & 31) << 3) | 4},${((key & 31) << 3) | 4})`)
}

const keyOf = (r, g, b) =>
  ((r > 255 ? 255 : r | 0) >> 3 << 10) | ((g > 255 ? 255 : g | 0) >> 3 << 5) | ((b > 255 ? 255 : b | 0) >> 3)

export function createKoiPond(canvas, options = {}) {
  const opt = { fontSize: 12, fps: 24, seed: 7, ...options }
  const ctx = canvas.getContext('2d')

  let W = 0, H = 0, dpr = 1, cw = 7, chh = 14, cols = 0, rows = 0
  let S = 0, ox = 0, oy = 0 // scene "cover" transform
  let CH, R, G, B // composite grid
  let FILL // 1 where a solid object (koi/pad/plant) sits: gets a faint cell background
  let LB // static light field
  let gCH, gR, gG, gB // static ground
  let fontStr = ''
  let time = 0
  let raf = 0
  let running = false
  let lastTs = 0
  let acc = 0
  let spawnIn = 2.5

  const rng = mulberry32(opt.seed)
  const SX = new Float32Array(64), SY = new Float32Array(64), SA = new Float32Array(64)

  const pads = PAD_SRC.map(([x, y, r]) => ({
    x, y, r, s: rng(), notch: rng() * Math.PI * 2, veins: 9 + Math.floor(rng() * 6),
    tone: rng(), blem: rng() * 0.9, cx: 0, cy: 0, rr: 0,
  }))
  const plants = PLANT_SRC.map(([x, y, rx, ry, seed, dens]) => ({ x, y, rx, ry, seed, dens }))
  const koi = KOI_SRC.map((k, i) => ({
    ...k, seed: i + 1, phase: rng() * 6.28, rate: 2.4 + rng() * 0.8, wig: 0.2 + rng() * 0.08,
    pscale: 5 + rng() * 3, turnAmp: 0.06 + rng() * 0.05, turnFreq: 0.12 + rng() * 0.1, curv: 0,
  }))
  const duck = Array.from({ length: 70 }, () => ({
    pad: Math.floor(rng() * pads.length), ang: rng() * 6.28, dist: 1.08 + rng() * 0.7,
    dir: rng() < 0.5 ? -1 : 1, ch: rng() < 0.6 ? '.' : ',',
  }))
  let ripples = [{ x: 0.863, y: 0.32, born: -2.5, amp: 1 }]

  // ---- sizing -----------------------------------------------------------
  function resize(w, h, ratio = 1) {
    W = Math.max(1, Math.floor(w))
    H = Math.max(1, Math.floor(h))
    dpr = Math.min(ratio || 1, 2)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    fontStr = `${opt.fontSize}px ui-monospace, "JetBrains Mono", "IBM Plex Mono", SFMono-Regular, Menlo, Consolas, monospace`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.font = fontStr
    cw = Math.max(3, ctx.measureText('M').width)
    chh = Math.round(opt.fontSize * 1.18)
    cols = Math.ceil(W / cw)
    rows = Math.ceil(H / chh)
    S = Math.max(W, H * ASPECT)
    ox = (W - S) / 2
    oy = (H - S / ASPECT) / 2
    const n = cols * rows
    CH = new Uint8Array(n)
    FILL = new Uint8Array(n)
    R = new Float32Array(n); G = new Float32Array(n); B = new Float32Array(n)
    LB = new Float32Array(n)
    gCH = new Uint8Array(n)
    gR = new Float32Array(n); gG = new Float32Array(n); gB = new Float32Array(n)
    buildStatic()
    render()
  }

  function buildStatic() {
    const seed = opt.seed
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col
        const px = (col + 0.5) * cw
        const py = (row + 0.5) * chh
        const x = px / W
        const y = py / H

        // light field (vignette + warm pool bottom-left + soft diagonal shaft)
        const d = Math.sqrt(((x - 0.5) / 0.6) ** 2 + ((y - 0.46) / 0.52) ** 2)
        let l = 1.3 - 0.85 * smooth(0.25, 1.5, d)
        l += 0.3 * Math.exp(-(((x - 0.06) / 0.16) ** 2 + ((y - 0.86) / 0.18) ** 2))
        l += 0.1 * Math.exp(-(((x * 0.8 + y * 0.55 - 0.66) / 0.1) ** 2))
        LB[i] = Math.max(0.3, l)

        // ground: dim silt with a few pebbles and a warm patch bottom-left
        const n = fbm(px / (0.06 * S), py / (0.06 * S), seed, 3)
        const h = hash2(col, row, seed)
        const warm = Math.exp(-(((x - 0.06) ** 2) / 0.03 + ((y - 0.88) ** 2) / 0.03))
        const b = 0.35 + 0.65 * n
        gR[i] = 8 * b + 12 * warm
        gG[i] = 48 * b + 35 * warm
        gB[i] = 58 * b + 38 * warm
        if (h > 0.94) {
          gCH[i] = code('o')
          gR[i] += 26; gG[i] += 26; gB[i] += 20
        } else if (h > 0.18) {
          gCH[i] = code(".,:;+=*"[Math.min(6, (n * 7) | 0)])
        } else {
          gCH[i] = code('.')
        }
      }
    }
  }

  // ---- compositing ------------------------------------------------------
  function put(i, c, r, g, b, a) {
    if (a <= 0) return
    if (a > 1) a = 1
    R[i] += (r - R[i]) * a
    G[i] += (g - G[i]) * a
    B[i] += (b - B[i]) * a
    if (a >= 0.45 || CH[i] === 32) CH[i] = c
  }

  // 1 ── ground
  function layerGround() {
    CH.set(gCH); R.set(gR); G.set(gG); B.set(gB); FILL.fill(0)
  }

  // 2 ── koi
  function layerKoi() {
    const N = 44
    for (const f of koi) {
      const L = f.len * S
      const maxW = f.w * S
      const step = L / N
      let x = ox + f.x * S
      let y = oy + f.y * S
      SX[0] = x; SY[0] = y
      for (let k = 1; k <= N; k++) {
        const u = k / N
        const a = f.theta + Math.PI + f.curv * u + f.wig * Math.sin(f.phase - u * 5.5) * (0.1 + 1.4 * u * u)
        SA[k] = a
        x += Math.cos(a) * step
        y += Math.sin(a) * step
        SX[k] = x; SY[k] = y
      }
      SA[0] = SA[1]

      for (let k = N - 1; k >= 0; k--) {
        const u = (k + 0.5) / N
        const cx = (SX[k] + SX[k + 1]) / 2
        const cy = (SY[k] + SY[k + 1]) / 2
        const ta = SA[k + 1]
        const tx = Math.cos(ta), ty = Math.sin(ta)
        const nx = -ty, ny = tx
        const isTail = u > 0.8
        const r = Math.max(0.5 * maxW * (isTail ? tailW(u) : koiWidth(u)), chh * 0.5)
        if (cx + r < 0 || cx - r > W || cy + r < 0 || cy - r > H) continue
        const c0 = Math.max(0, Math.floor((cx - r) / cw)), c1 = Math.min(cols - 1, Math.floor((cx + r) / cw))
        const r0 = Math.max(0, Math.floor((cy - r) / chh)), r1 = Math.min(rows - 1, Math.floor((cy + r) / chh))
        for (let row = r0; row <= r1; row++) {
          for (let col = c0; col <= c1; col++) {
            const px = (col + 0.5) * cw, py = (row + 0.5) * chh
            const dx = px - cx, dy = py - cy
            if (dx * dx + dy * dy > r * r) continue
            const l = (dx * nx + dy * ny) / r
            const i = row * cols + col
            const pn = fbm(u * f.pscale + f.seed * 7.3, l * 0.8 + f.seed * 3.1, 17, 2)
            const p = smooth(f.thr - 0.05, f.thr + 0.05, pn)
            let cr = lerp(f.base[0], f.acc[0], p)
            let cg = lerp(f.base[1], f.acc[1], p)
            let cb = lerp(f.base[2], f.acc[2], p)
            const sh = (0.8 + 0.3 * (1 - l * l)) * (0.92 + 0.16 * hash2(col, row, f.seed))
            cr *= sh * 1.3; cg *= sh * 1.3; cb *= sh * 1.3
            FILL[i] = 1
            if (isTail) {
              const fade = 1 - 0.6 * smooth(0.9, 1, u)
              const k2 = hash2(col, row, f.seed + 4)
              put(i, ramp(TAIL_RAMP, lum(cr, cg, cb) * 0.9 + k2 * 0.2), cr * 1.05, cg * 1.05, cb * 1.05, 0.62 * fade)
            } else {
              const a = 1 - 0.5 * smooth(0.8, 1, Math.abs(l))
              put(i, ramp(KOI_RAMP, lum(cr, cg, cb) * 0.95), cr, cg, cb, a)
            }
          }
        }
      }

      // pectoral + pelvic fins: short fluttering chains of small discs
      const fins = [[0.3, 0.14, 0.55], [0.58, 0.08, 0.5]]
      for (const [fu, flen, phaseOff] of fins) {
        const k = Math.round(fu * N)
        const a = SA[k]
        const bx = Math.cos(a), by = Math.sin(a)
        const nx = -by, ny = bx
        const edge = 0.5 * maxW * koiWidth(fu) * 0.92
        for (const side of [-1, 1]) {
          const fl = Math.sin(f.phase * 0.6 + side * phaseOff * 4) * 0.28
          const ca = Math.cos(fl), sa = Math.sin(fl)
          let dxv = side * nx * 0.8 + bx * 0.6
          let dyv = side * ny * 0.8 + by * 0.6
          const ddx = dxv * ca - dyv * sa
          const ddy = dxv * sa + dyv * ca
          const ex = SX[k] + nx * side * edge
          const ey = SY[k] + ny * side * edge
          for (let j = 1; j <= 7; j++) {
            const s = j / 7
            const fx = ex + ddx * s * flen * L
            const fy = ey + ddy * s * flen * L
            const col = Math.floor(fx / cw), row = Math.floor(fy / chh)
            if (col < 0 || col >= cols || row < 0 || row >= rows) continue
            const rr = (1 - s * 0.6) * 1.25
            for (let oyc = -1; oyc <= 1; oyc++) {
              for (let oxc = -1; oxc <= 1; oxc++) {
                if (oxc * oxc + oyc * oyc > rr * rr) continue
                const cc = col + oxc, rw = row + oyc
                if (cc < 0 || cc >= cols || rw < 0 || rw >= rows) continue
                put(rw * cols + cc, code(s > 0.55 ? ';' : ':'),
                  f.base[0] * 0.95 + 20, f.base[1] * 0.95 + 20, f.base[2] * 0.95 + 20, 0.55 * (1 - s * 0.5))
              }
            }
          }
        }
      }

      // eyes: leave two gaps in the head
      if (maxW > chh * 1.6) {
        const k = 1
        const a = SA[k + 1]
        const nx = -Math.sin(a), ny = Math.cos(a)
        for (const side of [-1, 1]) {
          const ex = SX[1] + nx * side * maxW * 0.17
          const ey = SY[1] + ny * side * maxW * 0.17
          const col = Math.floor(ex / cw), row = Math.floor(ey / chh)
          if (col >= 0 && col < cols && row >= 0 && row < rows) put(row * cols + col, 32, 5, 5, 5, 1)
        }
      }
    }
  }

  // 3 ── water: depth tint + reflections
  function layerWater(t) {
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col
        const px = (col + 0.5) * cw, py = (row + 0.5) * chh
        const x = px / W, y = py / H
        R[i] = R[i] * 0.85 + 6 * 0.15
        G[i] = G[i] * 0.85 + 18 * 0.15
        B[i] = B[i] * 0.85 + 18 * 0.15

        const ex = Math.min(x, 1 - x)
        const m = clamp(Math.max(smooth(0.3, 0, ex), smooth(0.55, 1, y) * 0.8, smooth(0.28, 0, y) * 0.45), 0, 1)
        if (m <= 0.02) continue
        const n = fbm(px / (0.1 * S) + t * 0.02, py / (0.1 * S) - t * 0.015, opt.seed + 3, 3)
        const v = n + m * 0.45 - 0.25
        const blot = smooth(0.52, 0.62, v)
        if (blot > 0.02) {
          const k = 1 - blot * 0.92
          R[i] *= k; G[i] *= k; B[i] *= k
          if (blot > 0.6) CH[i] = 32
        }
        if (v > 0.46 && v < 0.53) {
          const rim = 1 - Math.abs(v - 0.495) / 0.035
          put(i, code(hash2(col, row, 5) > 0.5 ? '~' : '-'), 74, 98, 96, 0.55 * rim)
        }
      }
    }
  }

  // 4 ── waves
  function layerWaves(t) {
    // ambient crests
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const px = (col + 0.5) * cw, py = (row + 0.5) * chh
        const u = fbm(px * 0.004 + t * 0.03, py * 0.006 - t * 0.02, opt.seed + 5, 2)
        const band = Math.sin((px * 0.35 + py * 1.1) * 0.05 + u * 9 + t * 0.9)
        if (band > 0.93) {
          const s = (band - 0.93) / 0.07
          const c = u > 0.55 ? '~' : u > 0.4 ? '-' : "'"
          put(row * cols + col, code(c), 110, 142, 138, 0.55 * s)
        }
      }
    }
    // ripple rings
    const speed = 0.035 * S, gap = 0.028 * S, th = 0.007 * S, life = 10
    for (const rp of ripples) {
      const age = t - rp.born
      if (age < 0 || age > life) continue
      const fade = Math.pow(1 - age / life, 1.5) * rp.amp
      const Rr = age * speed
      const cx = ox + rp.x * S, cy = oy + rp.y * S
      const ext = Rr + th * 3
      const c0 = Math.max(0, Math.floor((cx - ext) / cw)), c1 = Math.min(cols - 1, Math.floor((cx + ext) / cw))
      const r0 = Math.max(0, Math.floor((cy - ext) / chh)), r1 = Math.min(rows - 1, Math.floor((cy + ext) / chh))
      for (let row = r0; row <= r1; row++) {
        for (let col = c0; col <= c1; col++) {
          const dx = (col + 0.5) * cw - cx, dy = (row + 0.5) * chh - cy
          const d = Math.sqrt(dx * dx + dy * dy)
          let v = 0
          for (let k = 0; k < 3; k++) {
            const rk = Rr - k * gap
            if (rk < 0) continue
            v += Math.exp(-(((d - rk) / th) ** 2)) * (1 - k * 0.3)
          }
          v *= fade
          if (v < 0.12) continue
          let tang = Math.atan2(dy, dx) + Math.PI / 2
          tang = ((tang % Math.PI) + Math.PI) % Math.PI
          const c = tang < Math.PI / 8 || tang > (7 * Math.PI) / 8 ? '-'
            : tang < (3 * Math.PI) / 8 ? '\\' : tang < (5 * Math.PI) / 8 ? '|' : '/'
          put(row * cols + col, code(c), 176, 204, 200, v * 1.1)
        }
      }
    }
  }

  // 5 ── lily pads
  function layerPads(t) {
    for (const p of pads) {
      const cx = ox + p.x * S + Math.sin(t * 0.5 + p.s * 6.28) * 0.0012 * S
      const cy = oy + p.y * (S / ASPECT) + Math.cos(t * 0.43 + p.s * 9) * 0.001 * S
      const r = p.r * S * (1 + 0.012 * Math.sin(t * 0.7 + p.s * 20))
      p.cx = cx; p.cy = cy; p.rr = r
      const ext = r * 1.25
      if (cx + ext < 0 || cx - ext > W || cy + ext < 0 || cy - ext > H) continue
      const c0 = Math.max(0, Math.floor((cx - ext) / cw)), c1 = Math.min(cols - 1, Math.floor((cx + ext) / cw))
      const r0 = Math.max(0, Math.floor((cy - ext) / chh)), r1 = Math.min(rows - 1, Math.floor((cy + ext) / chh))
      for (let row = r0; row <= r1; row++) {
        for (let col = c0; col <= c1; col++) {
          const px = (col + 0.5) * cw, py = (row + 0.5) * chh
          const dx = px - cx, dy = py - cy
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d > ext) continue
          const a = Math.atan2(dy, dx)
          const edge = r * (1 + 0.045 * Math.sin(a * 5 + p.s * 40) + 0.03 * Math.sin(a * 11 + p.s * 13))
          const i = row * cols + col
          if (d > edge) {
            if (d < edge * 1.2) { R[i] *= 0.7; G[i] *= 0.7; B[i] *= 0.7 } // shadow halo
            continue
          }
          const u = d / edge
          let da = a - p.notch
          da = Math.atan2(Math.sin(da), Math.cos(da))
          if (u > 0.04 && Math.abs(da) < 0.05 + 0.17 * u) continue // the V notch

          let cr = lerp(92, 128, p.tone), cg = lerp(138, 170, p.tone), cb = lerp(88, 108, p.tone)
          const bn = fbm(px * 0.02 + p.s * 50, py * 0.02, 3, 2)
          const bl = smooth(0.6, 0.76, bn) * p.blem
          cr = lerp(cr, 176, bl); cg = lerp(cg, 160, bl); cb = lerp(cb, 66, bl)

          let sh = 0.88 + 0.2 * Math.cos(a + 2.3) * u * u
          sh *= 0.88 + 0.24 * vnoise(px * 0.06, py * 0.06, 9 + ((p.s * 100) | 0))
          const vein = Math.abs(Math.sin(a * p.veins * 0.5)) < 0.09 && u > 0.12 && u < 0.95
          if (vein) sh *= 1.22
          cr *= sh * 1.02; cg *= sh * 1.02; cb *= sh * 1.02
          FILL[i] = 1

          let ch
          if (u > 0.93) ch = code('o')
          else if (u < 0.1) ch = code('O')
          else ch = ramp(PAD_RAMP, lum(cr, cg, cb) * 1.35 + (vein ? 0.12 : 0))
          put(i, ch, cr, cg, cb, 1)
        }
      }
    }
  }

  // 6 ── lighting
  function layerLighting(t) {
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col
        const px = (col + 0.5) * cw, py = (row + 0.5) * chh
        const c = vnoise(px * 0.011 + t * 0.12, py * 0.018 - t * 0.08, 91)
        const m = LB[i] * (0.86 + 0.28 * c)
        R[i] *= m; G[i] *= m; B[i] *= m
      }
    }
    // glints
    const tick = Math.floor(t * 2.5) + opt.seed
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col
        if (LB[i] < 0.55) continue
        const h = hash2(col, row, tick)
        if (h > 0.9988) put(i, code(h > 0.9994 ? '*' : '+'), 255, 244, 214, 1)
      }
    }
  }

  // 7 ── plants + duckweed
  function layerPlants(t) {
    for (const d of duck) {
      const p = pads[d.pad]
      if (!p.rr) continue
      const a = d.ang + t * 0.015 * d.dir
      const px = p.cx + Math.cos(a) * p.rr * d.dist
      const py = p.cy + Math.sin(a) * p.rr * d.dist
      const col = Math.floor(px / cw), row = Math.floor(py / chh)
      if (col < 0 || col >= cols || row < 0 || row >= rows) continue
      const i = row * cols + col
      const m = Math.max(0.3, LB[i])
      put(i, code(d.ch), 96 * m, 142 * m, 84 * m, 0.9)
    }

    for (const pl of plants) {
      const cx = ox + pl.x * S, cy = oy + pl.y * (S / ASPECT)
      const rx = pl.rx * S, ry = pl.ry * (S / ASPECT)
      const c0 = Math.max(0, Math.floor((cx - rx * 1.3) / cw)), c1 = Math.min(cols - 1, Math.floor((cx + rx * 1.3) / cw))
      const r0 = Math.max(0, Math.floor((cy - ry * 1.3) / chh)), r1 = Math.min(rows - 1, Math.floor((cy + ry * 1.3) / chh))
      const sway = Math.sin(t * 0.6 + pl.seed) * 2.2
      for (let row = r0; row <= r1; row++) {
        for (let col = c0; col <= c1; col++) {
          const px = (col + 0.5) * cw, py = (row + 0.5) * chh
          const dx = (px - cx) / rx, dy = (py - cy) / ry
          const dd = Math.sqrt(dx * dx + dy * dy)
          if (dd > 1.3) continue
          const n = fbm((px + sway) * 0.045, py * 0.06, pl.seed, 3)
          const m = 1 - dd + (n - 0.5) * 0.9
          if (m < 0.12 || n * pl.dens + 0.3 * (1 - pl.dens) < 0.3) continue
          const i = row * cols + col
          let cr = lerp(90, 178, n), cg = lerp(126, 178, n), cb = lerp(46, 70, n)
          if (dd > 0.75) { cr = lerp(cr, 160, 0.4); cg = lerp(cg, 120, 0.4); cb = lerp(cb, 50, 0.4) }
          const lit = Math.max(0.45, LB[i]) * 0.95
          FILL[i] = 1
          put(i, code('wv&%Y#'[Math.min(5, (n * 6) | 0)]), cr * lit, cg * lit, cb * lit, 1)
        }
      }
    }
  }

  // ---- frame ------------------------------------------------------------
  function render(t = time) {
    if (!CH) return
    layerGround()
    layerKoi()
    layerWater(t)
    layerWaves(t)
    layerPads(t)
    layerLighting(t)
    layerPlants(t)
    paint()
  }

  function paint() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = `rgb(${BG[0]},${BG[1]},${BG[2]})`
    ctx.fillRect(0, 0, W, H)
    ctx.font = fontStr
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    // pass 1: faint cell backgrounds under solid objects so shapes read as shapes
    let lastKey = -1
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col
        if (!FILL[i]) continue
        const key = keyOf(R[i] * 0.2, G[i] * 0.2, B[i] * 0.2)
        if (key !== lastKey) { ctx.fillStyle = styleFor(key); lastKey = key }
        ctx.fillRect(col * cw, row * chh, cw + 0.6, chh + 0.6)
      }
    }
    // pass 2: glyphs, batched by colour
    lastKey = -1
    for (let row = 0; row < rows; row++) {
      const y = (row + 0.5) * chh + 0.5
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col
        const c = CH[i]
        if (c === 32) continue
        const r = R[i], g = G[i], b = B[i]
        if (r + g + b < 30) continue
        const key = keyOf(r, g, b)
        if (key !== lastKey) { ctx.fillStyle = styleFor(key); lastKey = key }
        ctx.fillText(GLYPH[c], (col + 0.5) * cw, y)
      }
    }
  }

  function update(dt) {
    time += dt
    for (const f of koi) {
      f.phase += dt * f.rate
      const tau = f.turnAmp * Math.sin(time * f.turnFreq + f.seed * 6)
      f.theta += tau * dt
      f.curv = -tau * 4
      const v = f.speed * (0.85 + 0.3 * Math.sin(f.phase * 0.5))
      f.x += Math.cos(f.theta) * v * dt
      f.y += Math.sin(f.theta) * v * dt
      const m = 0.3 * S
      const px = ox + f.x * S, py = oy + f.y * S
      if (px < -m) f.x += (W + 2 * m) / S
      else if (px > W + m) f.x -= (W + 2 * m) / S
      if (py < -m) f.y += (H + 2 * m) / S
      else if (py > H + m) f.y -= (H + 2 * m) / S
    }
    spawnIn -= dt
    if (spawnIn <= 0) {
      ripples.push({ x: (0.1 + rng() * 0.8 * (W / S) - ox / S), y: (0.05 + rng() * 0.6), born: time, amp: 0.55 + rng() * 0.4 })
      spawnIn = 3 + rng() * 4
    }
    ripples = ripples.filter((r) => time - r.born < 10).slice(-12)
  }

  // ---- public API -------------------------------------------------------
  function ripple(canvasX, canvasY, amp = 0.9) {
    ripples.push({ x: (canvasX - ox) / S, y: (canvasY - oy) / S, born: time, amp })
    if (ripples.length > 12) ripples.shift()
  }

  function advance(seconds, dt = 1 / 30) {
    for (let s = 0; s < seconds; s += dt) update(dt)
  }

  function loop(ts) {
    if (!running) return
    raf = requestAnimationFrame(loop)
    const dt = Math.min(0.1, (ts - lastTs) / 1000)
    lastTs = ts
    acc += dt
    const frame = 1 / opt.fps
    if (acc < frame) return
    update(acc)
    acc = 0
    render()
  }

  function start() {
    if (running) return
    running = true
    lastTs = performance.now()
    acc = 0
    raf = requestAnimationFrame(loop)
  }
  function stop() {
    running = false
    cancelAnimationFrame(raf)
  }

  function toText() {
    let out = ''
    for (let row = 0; row < rows; row++) {
      let line = ''
      for (let col = 0; col < cols; col++) line += GLYPH[CH[row * cols + col] || 32]
      out += line.replace(/\s+$/, '') + '\n'
    }
    return out
  }

  return {
    resize, render, start, stop, advance, ripple, toText,
    setFps: (v) => { opt.fps = v },
    destroy: stop,
    get running() { return running },
  }
}
