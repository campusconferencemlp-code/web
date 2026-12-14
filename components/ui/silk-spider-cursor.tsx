"use client"

// Football Net Cursor: a 3D football (soccer ball) rolls across your page,
// follows your pointer with realistic rolling physics, and stretches live
// football goal nets between marked elements.
//
//   enter   the ball drops in from the top of the page, bounces realistically
//           with a subtle impact squash, and settles onto the surface.
//   roll    it eases smoothly after the pointer and rotates around its motion
//           axis so it genuinely rolls instead of sliding.
//   net     crossing between marked elements anchors a multi-strand football
//           goal net mesh using their live DOMRects, so nets stay attached on
//           scroll and resize. Rolling into any net pushes and billows the
//           mesh particles like hitting the back of a goal net.
//   sleep   when idle, it rests and floats "z z z"; the next move wakes it
//           with a hop.
//   clear   Delete or Backspace releases every net from its anchors so the
//           goal netting falls loose and fades out.

import * as React from "react"
import * as THREE from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"

export interface FootballCursorProps {
  /** CSS selector for elements that football nets may anchor to. */
  anchorSelector?: string
  /** Ball diameter in px. Defaults to a size that scales with the viewport. */
  size?: number
  /** Goal net twine colour. */
  netColor?: string
  /** Alias for netColor (kept for compatibility). */
  silkColor?: string
  /** Page colour behind the ball, used as hemisphere bounce light. */
  bounceColor?: string
  /** Shadow colour cast on the page. */
  shadowColor?: string
  /** Maximum number of live nets kept at once; oldest fade out past this. */
  maxNets?: number
  /** Alias for maxNets (kept for compatibility). */
  maxThreads?: number
  /** Still time before the ball rests ("z z z"), ms. */
  sleepAfter?: number
  /** Pre-seeded goal nets stretched across marked elements on load. */
  seedNets?: number
  /** Alias for seedNets (kept for compatibility). */
  seedWebs?: number
  /** Drop in and bounce from the top of the page. */
  enter?: boolean
  /** Keys that clear the nets. */
  clearKeys?: string[]
  /** "fixed" covers the viewport; "absolute" covers the nearest positioned parent. */
  position?: "fixed" | "absolute"
  zIndex?: number
  /** Device-pixel-ratio cap for both canvases. */
  maxDpr?: number
  className?: string
  /** Unused legacy props preserved for drop-in compatibility. */
  modelSrc?: string
  topTextureSrc?: string
  faceTextureSrc?: string
  fly?: boolean
}

export type SilkSpiderCursorProps = FootballCursorProps

// ---------------------------------------------------------------------------
// Football Goal Nets: shared Verlet particle & constraint pool so nets hang,
// stretch, and billow realistically when struck by the football.
// ---------------------------------------------------------------------------

const MAXP = 12000
const MAXC = 24000

type AnchorRef = { el: Element | null; u: number; v: number; sx: number; sy: number }

type GoalNet = {
  id: number
  kind: "drag" | "goal"
  rows: number
  cols: number
  /** Grid particle indices of length rows * cols (for "goal"), or ribbon chain (for "drag"). */
  grid: number[]
  parts: number[]
  cons: number[]
  state: number // 0 drag, 1 set, 2 dying
  alpha: number
  born: number
  dieT: number
  elA: Element | null
  elB: Element | null
}

function createNetPool() {
  const X = new Float32Array(MAXP)
  const Y = new Float32Array(MAXP)
  const PX = new Float32Array(MAXP)
  const PY = new Float32Array(MAXP)
  const INV = new Float32Array(MAXP)
  const PIN = new Int32Array(MAXP).fill(-1)
  const CA = new Int32Array(MAXC)
  const CB = new Int32Array(MAXC)
  const CR = new Float32Array(MAXC)
  const CON = new Uint8Array(MAXC)
  const freeP = [] as number[]
  const freeC = [] as number[]
  for (let i = MAXP - 1; i >= 0; i--) freeP.push(i)
  for (let i = MAXC - 1; i >= 0; i--) freeC.push(i)
  const anchors = [] as (AnchorRef | null)[]
  const freeA = [] as number[]
  const nets = [] as GoalNet[]
  let nextId = 1

  const hw = { p: 0, c: 0 }

  const addAnchor = (a: AnchorRef) => {
    const id = freeA.length ? (freeA.pop() as number) : anchors.length
    anchors[id] = a
    return id
  }

  const particle = (x: number, y: number, anchor: number) => {
    const i = freeP.pop()
    if (i === undefined) return -1
    hw.p = Math.max(hw.p, i + 1)
    X[i] = PX[i] = x
    Y[i] = PY[i] = y
    PIN[i] = anchor
    INV[i] = anchor >= 0 ? 0 : 1
    return i
  }

  const constraint = (a: number, b: number, rest: number) => {
    if (a < 0 || b < 0) return -1
    const c = freeC.pop()
    if (c === undefined) return -1
    hw.c = Math.max(hw.c, c + 1)
    CA[c] = a
    CB[c] = b
    CR[c] = rest
    CON[c] = 1
    return c
  }

  const unpin = (p: number) => {
    const a = PIN[p]
    if (a >= 0) {
      anchors[a] = null
      freeA.push(a)
    }
    PIN[p] = -1
    INV[p] = 1
  }

  const freeNet = (n: GoalNet) => {
    for (const c of n.cons) {
      CON[c] = 0
      freeC.push(c)
    }
    for (const p of n.parts) {
      const a = PIN[p]
      if (a >= 0) {
        anchors[a] = null
        freeA.push(a)
      }
      PIN[p] = -1
      INV[p] = 0
      freeP.push(p)
    }
    n.cons.length = 0
    n.parts.length = 0
    n.grid.length = 0
  }

  const newNet = (kind: "drag" | "goal", elA: Element | null, elB: Element | null): GoalNet => {
    const n: GoalNet = {
      id: nextId++,
      kind,
      rows: 0,
      cols: 0,
      grid: [],
      parts: [],
      cons: [],
      state: 0,
      alpha: 1,
      born: 0,
      dieT: 0,
      elA,
      elB,
    }
    nets.push(n)
    return n
  }

  const dragLength = (n: GoalNet) => {
    let L = 0
    for (let k = 1; k < n.parts.length; k++) {
      const a = n.parts[k - 1]
      const b = n.parts[k]
      L += Math.hypot(X[b] - X[a], Y[b] - Y[a])
    }
    return L
  }

  return {
    X, Y, PX, PY, INV, PIN, CA, CB, CR, CON, anchors, nets, hw,
    addAnchor, particle, constraint, unpin, freeNet, newNet, dragLength,
  }
}

type NetPool = ReturnType<typeof createNetPool>

function stepNets(s: NetPool, dt: number, time: number, rects: Map<Element, DOMRect>, iters: number) {
  const { X, Y, PX, PY, INV, PIN, CA, CB, CR, CON, anchors, hw } = s
  const g = 520 * dt * dt
  for (let i = 0; i < hw.p; i++) {
    const a = PIN[i]
    if (a >= 0) {
      const an = anchors[a]
      if (!an) continue
      if (an.el) {
        const r = rects.get(an.el)
        if (r) {
          X[i] = r.left + an.u * r.width
          Y[i] = r.top + an.v * r.height
        }
      } else {
        X[i] = an.sx
        Y[i] = an.sy
      }
      PX[i] = X[i]
      PY[i] = Y[i]
      continue
    }
    if (INV[i] === 0) continue
    const vx = (X[i] - PX[i]) * 0.982
    const vy = (Y[i] - PY[i]) * 0.982
    PX[i] = X[i]
    PY[i] = Y[i]
    const breeze = Math.sin(time * 1.1 + X[i] * 0.008 + Y[i] * 0.005) * 7 * dt * dt
    X[i] += vx + breeze
    Y[i] += vy + g * INV[i]
  }

  for (let it = 0; it < iters; it++) {
    for (let c = 0; c < hw.c; c++) {
      if (!CON[c]) continue
      const a = CA[c]
      const b = CB[c]
      const wa = INV[a]
      const wb = INV[b]
      const w = wa + wb
      if (w === 0) continue
      const dx = X[b] - X[a]
      const dy = Y[b] - Y[a]
      const d = Math.sqrt(dx * dx + dy * dy) || 1e-6
      if (d <= CR[c]) continue
      const k = ((d - CR[c]) / d / w) * 0.92
      X[a] += dx * k * wa
      Y[a] += dy * k * wa
      X[b] -= dx * k * wb
      Y[b] -= dy * k * wb
    }
  }
}

// ---------------------------------------------------------------------------
// 3D Football: procedural truncated-icosahedron (12 pentagons, 20 hexagons)
// leather diffuse + bump textures on a sphere for crisp seams and lighting.
// ---------------------------------------------------------------------------

function createFootballTextures() {
  const phi = (1 + Math.sqrt(5)) / 2
  const rawVerts: [number, number, number][] = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ]
  const V = rawVerts.map(([x, y, z]) => {
    const l = Math.hypot(x, y, z)
    return [x / l, y / l, z / l] as [number, number, number]
  })
  const dot3 = (a: [number, number, number], b: [number, number, number]) =>
    a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

  const F: [number, number, number][] = []
  for (let a = 0; a < V.length; a++) {
    for (let b = a + 1; b < V.length; b++) {
      if (dot3(V[a], V[b]) < 0.4) continue
      for (let c = b + 1; c < V.length; c++) {
        if (dot3(V[a], V[c]) < 0.4 || dot3(V[b], V[c]) < 0.4) continue
        const sx = V[a][0] + V[b][0] + V[c][0]
        const sy = V[a][1] + V[b][1] + V[c][1]
        const sz = V[a][2] + V[b][2] + V[c][2]
        const l = Math.hypot(sx, sy, sz)
        F.push([sx / l, sy / l, sz / l])
      }
    }
  }

  // Exact vertex-plane normalization constants for a truncated icosahedron.
  const DP = (2 + 1 / Math.sqrt(5)) / 3
  const DH = Math.sqrt((5 + 2 * Math.sqrt(5)) / 15)

  const W = 1024
  const H = 512
  const colorCanvas = document.createElement("canvas")
  colorCanvas.width = W
  colorCanvas.height = H
  const cCtx = colorCanvas.getContext("2d") as CanvasRenderingContext2D
  const cImg = cCtx.createImageData(W, H)

  const bumpCanvas = document.createElement("canvas")
  bumpCanvas.width = W
  bumpCanvas.height = H
  const bCtx = bumpCanvas.getContext("2d") as CanvasRenderingContext2D
  const bImg = bCtx.createImageData(W, H)

  const cData = cImg.data
  const bData = bImg.data

  for (let y = 0; y < H; y++) {
    const v = (y + 0.5) / H
    const polar = v * Math.PI
    const sp = Math.sin(polar)
    const cp = Math.cos(polar)

    for (let x = 0; x < W; x++) {
      const u = (x + 0.5) / W
      const az = u * Math.PI * 2
      const px = sp * Math.cos(az)
      const py = cp
      const pz = sp * Math.sin(az)

      let best1 = -Infinity
      let best2 = -Infinity
      let bestIdx = 0

      for (let k = 0; k < V.length; k++) {
        const s = (px * V[k][0] + py * V[k][1] + pz * V[k][2]) / DP
        if (s > best1) {
          best2 = best1
          best1 = s
          bestIdx = k
        } else if (s > best2) {
          best2 = s
        }
      }

      for (let k = 0; k < F.length; k++) {
        const s = (px * F[k][0] + py * F[k][1] + pz * F[k][2]) / DH
        if (s > best1) {
          best2 = best1
          best1 = s
          bestIdx = 12 + k
        } else if (s > best2) {
          best2 = s
        }
      }

      const gap = best1 - best2
      const isPent = bestIdx < 12

      // Deterministic fine leather grain
      const h = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
      const grain = (h - Math.floor(h) - 0.5) * 10

      const idx = (y * W + x) * 4
      if (gap < 0.015) {
        // Stitched panel seam groove
        const groove = gap / 0.015
        const r = (isPent ? 14 : 42) + groove * 24
        cData[idx] = r
        cData[idx + 1] = r + 2
        cData[idx + 2] = r + 8
        cData[idx + 3] = 255
        const bv = Math.round(45 + groove * 90)
        bData[idx] = bData[idx + 1] = bData[idx + 2] = bv
        bData[idx + 3] = 255
      } else {
        // Soft pillow bevel near the seam
        const bevel = Math.min(1, (gap - 0.015) / 0.032)
        if (isPent) {
          const base = 22 + bevel * 6 + grain * 0.45
          cData[idx] = Math.max(0, Math.min(255, base))
          cData[idx + 1] = Math.max(0, Math.min(255, base + 2))
          cData[idx + 2] = Math.max(0, Math.min(255, base + 9))
        } else {
          const shade = 228 + bevel * 20 + grain * 0.55
          cData[idx] = Math.max(0, Math.min(255, shade - 3))
          cData[idx + 1] = Math.max(0, Math.min(255, shade - 1))
          cData[idx + 2] = Math.max(0, Math.min(255, shade + 4))
        }
        cData[idx + 3] = 255
        const bv = Math.max(0, Math.min(255, Math.round(185 + bevel * 58 + grain * 1.1)))
        bData[idx] = bData[idx + 1] = bData[idx + 2] = bv
        bData[idx + 3] = 255
      }
    }
  }

  cCtx.putImageData(cImg, 0, 0)
  bCtx.putImageData(bImg, 0, 0)

  const map = new THREE.CanvasTexture(colorCanvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = THREE.RepeatWrapping
  map.anisotropy = 4

  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  bumpMap.wrapS = THREE.RepeatWrapping
  bumpMap.anisotropy = 4

  return { map, bumpMap }
}

// ---------------------------------------------------------------------------

const isTyping = (el: Element | null) =>
  !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || (el as HTMLElement).isContentEditable)

function mulberry(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const damp = (k: number, dt: number) => 1 - Math.exp(-k * dt)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export function FootballCursor({
  anchorSelector = "[data-net-anchor], [data-silk-anchor]",
  size,
  netColor,
  silkColor = "#ffffff",
  bounceColor = "#1530e6",
  shadowColor = "#000a3a",
  maxNets,
  maxThreads = 24,
  sleepAfter = 4500,
  enter = true,
  seedNets,
  seedWebs = 0,
  clearKeys = ["Delete", "Backspace"],
  position = "fixed",
  zIndex = 50,
  maxDpr = 2,
  className,
}: FootballCursorProps) {
  const resolvedNetColor = netColor ?? silkColor
  const resolvedMaxNets = maxNets ?? maxThreads
  const resolvedSeedNets = seedNets ?? seedWebs

  const wrapRef = React.useRef<HTMLDivElement | null>(null)
  const netRef = React.useRef<HTMLCanvasElement | null>(null)
  const glRef = React.useRef<HTMLCanvasElement | null>(null)
  const opts = React.useRef({
    anchorSelector,
    size,
    netColor: resolvedNetColor,
    maxNets: resolvedMaxNets,
    sleepAfter,
    enter,
    clearKeys,
  })
  opts.current = {
    anchorSelector,
    size,
    netColor: resolvedNetColor,
    maxNets: resolvedMaxNets,
    sleepAfter,
    enter,
    clearKeys,
  }

  React.useEffect(() => {
    const wrap = wrapRef.current
    const netCanvas = netRef.current
    const glCanvas = glRef.current
    if (!wrap || !netCanvas || !glCanvas) return
    const ctx = netCanvas.getContext("2d")
    if (!ctx) return

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    const rand = mulberry(0x90a1)

    // ---------------- renderer ----------------
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas: glCanvas, alpha: true, antialias: true, powerPreference: "high-performance" })
    } catch {
      return
    }
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.0
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex
    scene.environmentIntensity = 0.48

    const hemi = new THREE.HemisphereLight(0xfff8f0, new THREE.Color(bounceColor), 0.55)
    hemi.position.set(0, 0, 1)
    scene.add(hemi)

    const key = new THREE.DirectionalLight(0xfff5e8, 2.0)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.radius = 5
    key.shadow.bias = -0.0008
    key.shadow.normalBias = 0.5
    scene.add(key, key.target)

    const rim = new THREE.DirectionalLight(0xc7d8ff, 0.8)
    scene.add(rim, rim.target)

    const camera = new THREE.PerspectiveCamera(20, 1, 1, 20000)

    const catcher = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.ShadowMaterial({ color: new THREE.Color(shadowColor), opacity: 0.42 }),
    )
    catcher.receiveShadow = true
    scene.add(catcher)

    const blobCanvas = document.createElement("canvas")
    blobCanvas.width = blobCanvas.height = 64
    const bctx = blobCanvas.getContext("2d") as CanvasRenderingContext2D
    const bg = bctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    bg.addColorStop(0, "rgba(0,0,0,0.52)")
    bg.addColorStop(0.55, "rgba(0,0,0,0.16)")
    bg.addColorStop(1, "rgba(0,0,0,0)")
    bctx.fillStyle = bg
    bctx.fillRect(0, 0, 64, 64)
    const blobTex = new THREE.CanvasTexture(blobCanvas)
    const blob = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, color: new THREE.Color(shadowColor) }),
    )
    blob.position.z = 0.2
    scene.add(blob)

    // 3D Football mesh
    const { map: ballMap, bumpMap: ballBump } = createFootballTextures()
    const ballGeo = new THREE.SphereGeometry(0.5, 48, 32)
    const ballMat = new THREE.MeshStandardMaterial({
      map: ballMap,
      bumpMap: ballBump,
      bumpScale: 0.018,
      roughness: 0.44,
      metalness: 0.04,
      envMapIntensity: 0.9,
    })
    const ballGroup = new THREE.Group()
    const ballMesh = new THREE.Mesh(ballGeo, ballMat)
    ballMesh.castShadow = true
    ballMesh.quaternion.setFromEuler(new THREE.Euler(0.35, 0.55, 0.2))
    ballGroup.add(ballMesh)
    scene.add(ballGroup)

    // ---------------- sizing ----------------
    let W = 0, H = 0, dpr = 1, S = 76
    const resize = () => {
      const r = wrap.getBoundingClientRect()
      W = Math.max(1, r.width)
      H = Math.max(1, r.height)
      dpr = Math.min(maxDpr, window.devicePixelRatio || 1)
      netCanvas.width = Math.round(W * dpr)
      netCanvas.height = Math.round(H * dpr)
      renderer.setPixelRatio(dpr)
      renderer.setSize(W, H, false)
      const fov = camera.fov * (Math.PI / 180)
      const dist = H / 2 / Math.tan(fov / 2)
      camera.aspect = W / H
      camera.position.set(W / 2, -H / 2, dist)
      camera.near = dist * 0.5
      camera.far = dist * 1.6
      camera.lookAt(W / 2, -H / 2, 0)
      camera.updateProjectionMatrix()
      S = opts.current.size ?? clamp(Math.min(W, H * 1.4) * 0.088, 58, 96)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    // ---------------- football state (page px, y down) ----------------
    const ball = {
      x: W * 0.5,
      y: -S * 1.2,
      vx: 0,
      vy: 0,
      z: 0, // height above page surface (in px, >= 0)
      vz: 0,
      squash: 0,
      mode: reduced ? "idle" : opts.current.enter ? "enter" : "idle",
      t: 0,
      idleT: 0,
      sleep: 0,
      enterX: W * 0.5,
      enterY: H * 0.34,
      bounces: 0,
      landed: false,
    }
    if (ball.mode !== "enter") {
      ball.x = reduced ? W * 0.6 : W * 0.5
      ball.y = reduced ? H * 0.24 : H * 0.38
      ball.landed = true
    } else {
      ball.z = S * 1.8
      ball.vz = 0
    }
    const ptr = { x: ball.x, y: ball.y, has: false, lastMove: -1e9, ix: 0, iy: 0 }

    // ---------------- net state ----------------
    const pool = createNetPool()
    let drag: GoalNet | null = null
    let dragEl: Element | null = null
    let tackX = 0, tackY = 0
    let anchorEls = [] as Element[]
    let anchorScan = 0
    const rects = new Map<Element, DOMRect>()

    const scanAnchors = () => {
      const root = position === "fixed" ? document : wrap.parentElement ?? document
      anchorEls = Array.from(root.querySelectorAll(opts.current.anchorSelector))
    }
    scanAnchors()

    const anchorAt = (x: number, y: number, el: Element | null) => {
      if (!el) return pool.addAnchor({ el: null, u: 0, v: 0, sx: x, sy: y })
      const r = rects.get(el) as DOMRect
      return pool.addAnchor({
        el,
        u: clamp((x - r.left) / Math.max(1, r.width), 0, 1),
        v: clamp((y - r.top) / Math.max(1, r.height), 0, 1),
        sx: x,
        sy: y,
      })
    }

    const setNets = () => pool.nets.filter((n) => n.state === 1)

    // Create a rectangular/draped football goal net mesh between two anchor
    // points (ax, ay) on elA and (bx, by) on elB.
    const buildGoalNet = (
      ax: number, ay: number, elA: Element,
      bx: number, by: number, elB: Element,
      depthScale = 1,
    ) => {
      const dx = bx - ax
      const dy = by - ay
      const dist = Math.hypot(dx, dy)
      if (dist < S * 0.7) return null

      const cell = clamp(S * 0.26, 15, 24)
      const cols = clamp(Math.round(dist / cell) + 1, 5, 16)
      const rows = clamp(Math.round((4 + rand() * 2) * depthScale), 3, 6)
      const netH = (rows - 1) * cell * 0.85

      const n = pool.newNet("goal", elA, elB)
      n.rows = rows
      n.cols = cols
      n.state = 1
      n.born = ball.t

      const ra = rects.get(elA)
      const rb = rects.get(elB)
      const aBottomY = ra ? Math.min(ay + netH, Math.max(ay + cell, ra.bottom)) : ay + netH
      const bBottomY = rb ? Math.min(by + netH, Math.max(by + cell, rb.bottom)) : by + netH

      const grid: number[] = new Array(rows * cols).fill(-1)
      for (let r = 0; r < rows; r++) {
        const rv = r / (rows - 1)
        const leftX = ax
        const leftY = ay + (aBottomY - ay) * rv
        const rightX = bx
        const rightY = by + (bBottomY - by) * rv
        const sag = Math.sin(rv * Math.PI) * 0.04 * dist

        for (let c = 0; c < cols; c++) {
          const cu = c / (cols - 1)
          const px = leftX + (rightX - leftX) * cu
          const py = leftY + (rightY - leftY) * cu + Math.sin(cu * Math.PI) * (0.04 * dist + sag)

          let pin = -1
          if (c === 0 && (r === 0 || r === rows - 1)) {
            pin = anchorAt(px, py, elA)
          } else if (c === cols - 1 && (r === 0 || r === rows - 1)) {
            pin = anchorAt(px, py, elB)
          } else if (r === 0 && cols >= 7 && c === Math.floor(cols / 2) && elA === elB) {
            pin = anchorAt(px, ay, elA)
          }

          const p = pool.particle(px, py, pin)
          if (p < 0) {
            pool.freeNet(n)
            pool.nets.splice(pool.nets.indexOf(n), 1)
            return null
          }
          grid[r * cols + c] = p
          n.parts.push(p)
        }
      }

      n.grid = grid
      const hStep = dist / (cols - 1)
      const vStep = Math.max(10, netH / (rows - 1))
      const dStep = Math.hypot(hStep, vStep)

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = grid[r * cols + c]
          if (c + 1 < cols) {
            const right = grid[r * cols + (c + 1)]
            const rest = (r === 0 ? 1.015 : 1.04) * Math.hypot(pool.X[right] - pool.X[p], pool.Y[right] - pool.Y[p])
            n.cons.push(pool.constraint(p, right, Math.max(4, rest)))
          }
          if (r + 1 < rows) {
            const down = grid[(r + 1) * cols + c]
            const rest = 1.03 * Math.hypot(pool.X[down] - pool.X[p], pool.Y[down] - pool.Y[p])
            n.cons.push(pool.constraint(p, down, Math.max(4, rest)))
          }
          // Subtle diagonal shear keeps the goal-net diamond structure crisp
          if (r + 1 < rows && c + 1 < cols) {
            const br = grid[(r + 1) * cols + (c + 1)]
            n.cons.push(pool.constraint(p, br, dStep * 1.06))
          }
        }
      }

      const live = setNets()
      const over = live.length - opts.current.maxNets
      for (let k = 0; k < over; k++) killNet(live[k], false)

      return n
    }

    const startDrag = (x: number, y: number, el: Element) => {
      const t = pool.newNet("drag", el, null)
      const a = pool.particle(x, y, anchorAt(x, y, el))
      const s = pool.particle(x, y, pool.addAnchor({ el: null, u: 0, v: 0, sx: x, sy: y }))
      if (a < 0 || s < 0) return null
      t.parts.push(a, s)
      t.cons.push(pool.constraint(a, s, 0.5))
      t.born = ball.t
      drag = t
      dragEl = el
      tackX = x
      tackY = y
      return t
    }

    const feedDrag = (x: number, y: number) => {
      if (!drag) return
      const s = drag.parts[drag.parts.length - 1]
      const an = pool.anchors[pool.PIN[s]]
      if (an) {
        an.sx = x
        an.sy = y
      }
      const prev = drag.parts[drag.parts.length - 2]
      const seg = clamp(S * 0.24, 14, 24)
      const d = Math.hypot(x - pool.X[prev], y - pool.Y[prev])
      if (d > seg && drag.parts.length < 48) {
        pool.unpin(s)
        pool.X[s] = pool.PX[s] = x
        pool.Y[s] = pool.PY[s] = y
        const c = drag.cons[drag.cons.length - 1]
        pool.CR[c] = d
        const ns = pool.particle(x, y, pool.addAnchor({ el: null, u: 0, v: 0, sx: x, sy: y }))
        if (ns < 0) return
        drag.parts.push(ns)
        drag.cons.push(pool.constraint(s, ns, 0.5))
      } else {
        pool.CR[drag.cons[drag.cons.length - 1]] = Math.max(0.5, d)
      }
    }

    const attachGoalNet = (x: number, y: number, el: Element) => {
      if (!drag || !dragEl) return
      const ax = pool.X[drag.parts[0]]
      const ay = pool.Y[drag.parts[0]]
      const srcEl = dragEl

      pool.freeNet(drag)
      const idx = pool.nets.indexOf(drag)
      if (idx >= 0) pool.nets.splice(idx, 1)
      drag = null

      if (Math.hypot(x - ax, y - ay) >= S * 0.8) {
        buildGoalNet(ax, ay, srcEl, x, y, el, 0.9)
      }
      startDrag(x, y, el)
    }

    const killNet = (n: GoalNet, burst: boolean) => {
      if (n.state === 2) return
      n.state = 2
      n.dieT = 0
      for (const p of n.parts) {
        pool.unpin(p)
        if (burst) {
          pool.PX[p] = pool.X[p] - (rand() - 0.5) * 6
          pool.PY[p] = pool.Y[p] + 1 + rand() * 3
        }
      }
    }

    const clearAll = () => {
      for (const n of pool.nets) killNet(n, true)
      drag = null
      dragEl = null
      if (ball.mode === "sleep") wake()
      ball.vz += S * 2.1
    }

    // Seed goal nets across nearby marked elements on load
    const seed = (count: number) => {
      const els = anchorEls.filter((e) => {
        const r = rects.get(e)
        return !!r && r.width > 8 && r.height > 8 && r.bottom > 0 && r.top < H
      })
      if (els.length < 2) return
      for (let k = 0, tries = 0; k < count && tries < count * 14; tries++) {
        const A = els[Math.floor(rand() * els.length)]
        const ra = rects.get(A) as DOMRect
        const near = els.filter((e) => {
          if (e === A) return false
          const rb = rects.get(e) as DOMRect
          const d = Math.hypot(
            rb.left + rb.width / 2 - (ra.left + ra.width / 2),
            rb.top + rb.height / 2 - (ra.top + ra.height / 2),
          )
          return d > S * 1.1 && d < Math.min(W, H) * 0.65
        })
        if (!near.length) continue
        const B = near[Math.floor(rand() * near.length)]
        const rb = rects.get(B) as DOMRect
        const aOnLeft = ra.left + ra.width / 2 <= rb.left + rb.width / 2
        const L = aOnLeft ? A : B
        const R = aOnLeft ? B : A
        const rl = rects.get(L) as DOMRect
        const rr = rects.get(R) as DOMRect
        const ax = rl.left + rl.width * (0.35 + rand() * 0.55)
        const ay = rl.top + rl.height * (0.1 + rand() * 0.35)
        const bx = rr.left + rr.width * (0.1 + rand() * 0.55)
        const by = rr.top + rr.height * (0.1 + rand() * 0.35)
        if (buildGoalNet(ax, ay, L, bx, by, R, 1.0)) k++
      }
    }
    let seeded = reduced || resolvedSeedNets <= 0

    // ---------------- input ----------------
    const onMove = (x: number, y: number) => {
      const r = wrap.getBoundingClientRect()
      const nx = x - r.left
      const ny = y - r.top
      if (!ptr.has || Math.hypot(nx - ptr.x, ny - ptr.y) > 0.5) ptr.lastMove = ball.t
      ptr.x = nx
      ptr.y = ny
      ptr.has = true
    }
    const pm = (e: PointerEvent) => onMove(e.clientX, e.clientY)
    const tm = (e: TouchEvent) => {
      const t = e.touches[0]
      if (t) onMove(t.clientX, t.clientY)
    }
    const kd = (e: KeyboardEvent) => {
      if (!opts.current.clearKeys.includes(e.key)) return
      if (isTyping(document.activeElement)) return
      if (!pool.nets.length) return
      clearAll()
    }
    window.addEventListener("pointermove", pm, { passive: true })
    window.addEventListener("pointerdown", pm, { passive: true })
    window.addEventListener("touchstart", tm, { passive: true })
    window.addEventListener("touchmove", tm, { passive: true })
    window.addEventListener("keydown", kd)

    const wake = () => {
      ball.mode = "roll"
      ball.idleT = 0
      ball.vz += S * 1.8
    }

    // Ball-into-net collision: rolling through a goal net billows its mesh.
    const pushNetsWithBall = (dt: number) => {
      if (reduced) return
      const speed = Math.hypot(ball.vx, ball.vy)
      const hitRadius = S * 0.62
      const impulseScale = clamp(speed / (S * 4), 0.15, 1.6) * dt * 60
      for (const n of pool.nets) {
        if (n.state !== 1) continue
        for (const p of n.parts) {
          if (pool.INV[p] === 0) continue
          const dx = pool.X[p] - ball.x
          const dy = pool.Y[p] - ball.y
          const d = Math.hypot(dx, dy)
          if (d < hitRadius) {
            const falloff = 1 - d / hitRadius
            const nx = d > 0.001 ? dx / d : 0
            const ny = d > 0.001 ? dy / d : 1
            const pushX = nx * 1.4 * falloff + (ball.vx / Math.max(1, speed)) * 2.8 * falloff * impulseScale
            const pushY = ny * 1.4 * falloff + (ball.vy / Math.max(1, speed)) * 2.8 * falloff * impulseScale
            pool.X[p] += pushX * 0.65
            pool.Y[p] += pushY * 0.65
            pool.PX[p] -= pushX * 0.25
            pool.PY[p] -= pushY * 0.25
          }
        }
      }
    }

    // ---------------- football physics ----------------
    const rollAxis = new THREE.Vector3()
    const stepQuat = new THREE.Quaternion()

    const updateBall = (dt: number) => {
      ball.t += dt
      const o = opts.current

      if (ball.mode === "enter") {
        // Drop onto enterY and bounce realistically
        const p = Math.min(1, ball.t / 0.85)
        const ease = 1 - Math.pow(1 - p, 2)
        ball.x = ball.enterX
        ball.y = -S + (ball.enterY + S) * ease

        const grav = S * 26
        ball.vz -= grav * dt
        ball.z += ball.vz * dt
        if (ball.z <= 0) {
          ball.z = 0
          if (Math.abs(ball.vz) > S * 1.4 && ball.bounces < 2) {
            ball.vz = -ball.vz * 0.48
            ball.squash = 0.22
            ball.bounces++
          } else {
            ball.vz = 0
            ball.landed = true
            ball.mode = "idle"
            ball.idleT = 0
            ptr.x = ball.x
            ptr.y = ball.y
          }
        }
        // Subtle spin during drop
        rollAxis.set(0.3, 1, 0.2).normalize()
        stepQuat.setFromAxisAngle(rollAxis, dt * 3.4)
        ballMesh.quaternion.premultiply(stepQuat)
        ball.squash += (0 - ball.squash) * damp(14, dt)
        return
      }

      const moved = ptr.has && ball.t - ptr.lastMove < 0.22
      const dx = ptr.x - ball.x
      const dy = ptr.y - ball.y
      const dist = Math.hypot(dx, dy)

      if (ball.mode === "sleep") {
        if (moved && Math.hypot(ptr.x - ptr.ix, ptr.y - ptr.iy) > 4) wake()
      } else if (moved || dist > S * 0.14) {
        if (ball.mode !== "roll") {
          ball.mode = "roll"
          ball.idleT = 0
        }
      }

      if (!reduced && ball.mode === "roll") {
        const maxV = S * 9.5
        const want = Math.min(maxV, Math.max(0, dist - 2) * 5.2)
        const ux = dist > 0.001 ? dx / dist : 0
        const uy = dist > 0.001 ? dy / dist : 0
        ball.vx += (ux * want - ball.vx) * damp(9.0, dt)
        ball.vy += (uy * want - ball.vy) * damp(9.0, dt)

        const stepX = ball.vx * dt
        const stepY = ball.vy * dt
        ball.x += stepX
        ball.y += stepY

        // True rolling rotation around axis perpendicular to motion on page plane
        const stepDist = Math.hypot(stepX, stepY)
        if (stepDist > 0.01) {
          const radius = S * 0.5
          rollAxis.set(stepY, stepX, 0).normalize()
          stepQuat.setFromAxisAngle(rollAxis, stepDist / Math.max(1, radius))
          ballMesh.quaternion.premultiply(stepQuat)
        }

        const speed = Math.hypot(ball.vx, ball.vy)
        if (!moved && dist <= 6 && speed < S * 0.14) {
          ball.mode = "idle"
          ball.idleT = 0
          ptr.ix = ptr.x
          ptr.iy = ptr.y
        }
      } else {
        ball.vx += (0 - ball.vx) * damp(10, dt)
        ball.vy += (0 - ball.vy) * damp(10, dt)
        ball.x += ball.vx * dt
        ball.y += ball.vy * dt
      }

      if (ball.mode === "idle") {
        ball.idleT += dt
        if (!reduced && ball.idleT * 1000 > o.sleepAfter) {
          ball.mode = "sleep"
          ptr.ix = ptr.x
          ptr.iy = ptr.y
        }
      }

      const sleeping = ball.mode === "sleep"
      ball.sleep += ((sleeping ? 1 : 0) - ball.sleep) * damp(sleeping ? 1.8 : 8, dt)

      // Vertical hop physics (on wake / clear)
      if (ball.z > 0 || ball.vz !== 0) {
        const grav = S * 26
        ball.vz -= grav * dt
        ball.z += ball.vz * dt
        if (ball.z <= 0) {
          ball.z = 0
          if (Math.abs(ball.vz) > S * 1.4) {
            ball.vz = -ball.vz * 0.4
            ball.squash = 0.16
          } else {
            ball.vz = 0
          }
        }
      }
      ball.squash += (0 - ball.squash) * damp(14, dt)
    }

    const placeBall = () => {
      const sq = ball.squash
      const sx = S * (1 + sq * 0.45)
      const sy = S * (1 + sq * 0.45)
      const sz = S * (1 - sq * 0.65)
      const idleRock = ball.mode === "sleep" ? Math.sin(ball.t * 1.8) * 0.025 : 0
      ballGroup.position.set(ball.x, -ball.y, S * 0.5 + ball.z - sq * S * 0.18)
      ballGroup.scale.set(sx, sy, sz)
      ballGroup.rotation.z = idleRock
    }

    const updateNets = () => {
      if (reduced || !ball.landed) return
      const speed = Math.hypot(ball.vx, ball.vy)
      const walking = speed > S * 0.18
      // Anchor trails from the trailing edge of the ball
      const tx = speed > 1 ? ball.x - (ball.vx / speed) * S * 0.35 : ball.x
      const ty = speed > 1 ? ball.y - (ball.vy / speed) * S * 0.35 : ball.y

      let el: Element | null = null
      let area = Infinity
      for (const e of anchorEls) {
        const r = rects.get(e)
        if (!r || tx < r.left || tx > r.right || ty < r.top || ty > r.bottom) continue
        const a = r.width * r.height
        if (a < area) {
          area = a
          el = e
        }
      }

      if (!drag) {
        if (el && walking) startDrag(tx, ty, el)
        return
      }
      feedDrag(tx, ty)

      if (el && walking) {
        const r = rects.get(el) as DOMRect
        const big = Math.max(r.width, r.height) > S * 2.2
        if (el !== dragEl) attachGoalNet(tx, ty, el)
        else if (big && Math.hypot(tx - tackX, ty - tackY) > S * 1.4) attachGoalNet(tx, ty, el)
      }

      if (drag && pool.dragLength(drag) > Math.hypot(W, H) * 0.85) {
        const d = drag
        drag = null
        dragEl = null
        killNet(d, false)
      }
    }

    // ---------------- drawing (goal net layer) ----------------
    const drawNets = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      const col = opts.current.netColor
      const { X, Y } = pool

      for (const n of pool.nets) {
        if (n.alpha <= 0.01) continue
        const fade = n.alpha * (n.kind === "drag" ? 0.65 : Math.min(1, 0.35 + (time - n.born) * 2.4))
        ctx.strokeStyle = col

        if (n.kind === "drag") {
          if (n.parts.length < 2) continue
          ctx.beginPath()
          ctx.moveTo(X[n.parts[0]], Y[n.parts[0]])
          for (let k = 1; k < n.parts.length; k++) {
            ctx.lineTo(X[n.parts[k]], Y[n.parts[k]])
          }
          ctx.globalAlpha = fade * 0.78
          ctx.lineWidth = 1.4
          ctx.setLineDash([4, 4])
          ctx.stroke()
          ctx.setLineDash([])
          continue
        }

        const { rows, cols, grid } = n
        if (rows < 2 || cols < 2) continue

        // 1. Interior diamond/square goal-net twine mesh
        ctx.beginPath()
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const p = grid[r * cols + c]
            if (p < 0) continue
            if (c + 1 < cols) {
              const pr = grid[r * cols + (c + 1)]
              if (pr >= 0) {
                ctx.moveTo(X[p], Y[p])
                ctx.lineTo(X[pr], Y[pr])
              }
            }
            if (r + 1 < rows) {
              const pd = grid[(r + 1) * cols + c]
              if (pd >= 0) {
                ctx.moveTo(X[p], Y[p])
                ctx.lineTo(X[pd], Y[pd])
              }
            }
            // Cross-lace diamond pattern inside each cell
            if (r + 1 < rows && c + 1 < cols) {
              const br = grid[(r + 1) * cols + (c + 1)]
              const bl = grid[(r + 1) * cols + c]
              const tr = grid[r * cols + (c + 1)]
              if (br >= 0) {
                ctx.moveTo(X[p], Y[p])
                ctx.lineTo(X[br], Y[br])
              }
              if (bl >= 0 && tr >= 0) {
                ctx.moveTo(X[tr], Y[tr])
                ctx.lineTo(X[bl], Y[bl])
              }
            }
          }
        }
        ctx.globalAlpha = fade * 0.14
        ctx.lineWidth = 2.6
        ctx.stroke()
        ctx.globalAlpha = fade * 0.56
        ctx.lineWidth = 0.9
        ctx.stroke()

        // 2. Thicker top headline rope & side goal cords
        ctx.beginPath()
        for (let c = 0; c < cols; c++) {
          const p = grid[c]
          if (c === 0) ctx.moveTo(X[p], Y[p])
          else ctx.lineTo(X[p], Y[p])
        }
        for (let r = 0; r < rows; r++) {
          const pl = grid[r * cols]
          const pr = grid[r * cols + (cols - 1)]
          if (r === 0) ctx.moveTo(X[pl], Y[pl])
          else ctx.lineTo(X[pl], Y[pl])
        }
        for (let r = 0; r < rows; r++) {
          const pr = grid[r * cols + (cols - 1)]
          if (r === 0) ctx.moveTo(X[pr], Y[pr])
          else ctx.lineTo(X[pr], Y[pr])
        }
        ctx.globalAlpha = fade * 0.92
        ctx.lineWidth = 2.0
        ctx.stroke()

        // 3. Corner tie knots where the goal net anchors to elements
        ctx.fillStyle = col
        ctx.globalAlpha = fade * 0.95
        const corners = [grid[0], grid[cols - 1], grid[(rows - 1) * cols], grid[rows * cols - 1]]
        for (const kp of corners) {
          if (kp < 0) continue
          ctx.beginPath()
          ctx.arc(X[kp], Y[kp], 2.5, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.globalAlpha = 1
      drawZ(time)
    }

    const drawZ = (time: number) => {
      if (ball.sleep < 0.4) return
      const a = (ball.sleep - 0.4) / 0.6
      const base = clamp(S / 76, 0.75, 1.3)
      ctx.fillStyle = opts.current.netColor
      ctx.textBaseline = "middle"
      for (let k = 0; k < 3; k++) {
        const ph = (time * 0.45 + k / 3) % 1
        const x = ball.x + S * 0.32 + ph * S * 0.25 + Math.sin(time * 1.4 + k * 2) * 4
        const y = ball.y - S * 0.35 - ph * S * 0.65
        ctx.globalAlpha = a * Math.sin(ph * Math.PI)
        ctx.font =
          "italic 700 " +
          Math.round((14 + ph * 10) * base) +
          "px ui-rounded, 'SF Pro Rounded', system-ui, sans-serif"
        ctx.fillText("z", x, y)
      }
      ctx.globalAlpha = 1
    }

    // ---------------- animation loop ----------------
    let raf = 0
    let last = 0
    let acc = 0
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const t = now / 1000
      let dt = last ? t - last : 1 / 60
      last = t
      dt = Math.min(dt, 1 / 20)

      anchorScan -= dt
      if (anchorScan <= 0) {
        scanAnchors()
        anchorScan = 1
      }
      const wr = wrap.getBoundingClientRect()
      rects.clear()
      for (const e of anchorEls) {
        const r = e.getBoundingClientRect()
        rects.set(e, new DOMRect(r.left - wr.left, r.top - wr.top, r.width, r.height))
      }

      if (!seeded) {
        seeded = true
        seed(resolvedSeedNets)
      }

      updateBall(dt)
      placeBall()
      updateNets()
      pushNetsWithBall(dt)

      // fixed 120 Hz net physics
      acc += dt
      let steps = 0
      while (acc >= 1 / 120 && steps < 4) {
        stepNets(pool, 1 / 120, ball.t, rects, 4)
        acc -= 1 / 120
        steps++
      }
      if (steps === 4) acc = 0

      for (let k = pool.nets.length - 1; k >= 0; k--) {
        const n = pool.nets[k]
        if (n.state === 2) {
          n.dieT += dt
          n.alpha = Math.max(0, 1 - n.dieT / 0.75)
          if (n.dieT > 0.8) {
            pool.freeNet(n)
            pool.nets.splice(k, 1)
          }
        }
      }

      drawNets(ball.t)

      // Shadow rig follows the football
      const span = S * 1.4
      key.position.set(ball.x - S * 1.1, -ball.y + S * 1.4, S * 4.0)
      key.target.position.set(ball.x, -ball.y, 0)
      const sc = key.shadow.camera as THREE.OrthographicCamera
      sc.left = -span
      sc.right = span
      sc.top = span
      sc.bottom = -span
      sc.near = 1
      sc.far = S * 10
      sc.updateProjectionMatrix()

      rim.position.set(ball.x + S * 1.2, -ball.y - S * 1.6, S * 1.2)
      rim.target.position.set(ball.x, -ball.y, 0)
      catcher.position.set(ball.x, -ball.y, 0)
      catcher.scale.set(span * 2.5, span * 2.5, 1)

      const heightFactor = clamp(1 - ball.z / (S * 2.2), 0.35, 1)
      const blobS = S * (0.92 + (1 - heightFactor) * 0.25)
      blob.position.set(ball.x + S * 0.06, -ball.y - S * 0.06, 0.2)
      blob.scale.set(blobS, blobS, 1)
        ; (blob.material as THREE.MeshBasicMaterial).opacity = 0.62 * heightFactor

      const pad = S * 1.15
      const x0 = clamp(ball.x - pad, 0, W)
      const x1 = clamp(ball.x + pad, 0, W)
      const y0 = clamp(ball.y - pad - ball.z, 0, H)
      const y1 = clamp(ball.y + pad, 0, H)
      if (x1 > x0 && y1 > y0) {
        renderer.setScissorTest(true)
        renderer.setScissor(x0, H - y1, x1 - x0, y1 - y0)
        renderer.render(scene, camera)
      }
    }

    const start = () => {
      if (!raf) {
        last = 0
        raf = requestAnimationFrame(frame)
      }
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const vis = () => (document.hidden ? stop() : start())
    document.addEventListener("visibilitychange", vis)
    start()

    return () => {
      stop()
      ro.disconnect()
      document.removeEventListener("visibilitychange", vis)
      window.removeEventListener("pointermove", pm)
      window.removeEventListener("pointerdown", pm)
      window.removeEventListener("touchstart", tm)
      window.removeEventListener("touchmove", tm)
      window.removeEventListener("keydown", kd)
      ballGeo.dispose()
      ballMat.dispose()
      ballMap.dispose()
      ballBump.dispose()
      blobTex.dispose()
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
    }
  }, [position, maxDpr, bounceColor, shadowColor, resolvedSeedNets])

  const layer = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    maxWidth: "none",
    pointerEvents: "none",
  } as React.CSSProperties

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={className}
      style={{
        position,
        inset: 0,
        width: "100%",
        height: position === "fixed" ? "100svh" : undefined,
        pointerEvents: "none",
        zIndex,
        overflow: "hidden",
      }}
    >
      <canvas ref={netRef} style={layer} />
      <canvas ref={glRef} style={layer} />
    </div>
  )
}

export default FootballCursor
export { FootballCursor as SilkSpiderCursor }
