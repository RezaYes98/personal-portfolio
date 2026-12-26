/**
 * Tear-open card pack. Loaded only by PackViewer, through a dynamic import, so
 * three.js never reaches another route. Draws only while something is moving.
 */
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/* ---------- maths ---------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const linear = (t) => t
const outCubic = (t) => 1 - (1 - t) ** 3
const inCubic = (t) => t ** 3
const inOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const outBack = (t) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2
const hash = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}
const noise = (x) => {
  const i = Math.floor(x)
  const f = x - i
  return lerp(hash(i), hash(i + 1), f * f * (3 - 2 * f)) * 2 - 1
}
const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const y = p(b)
  return '#' + p(a).map((v, i) => Math.round(lerp(v, y[i], t)).toString(16).padStart(2, '0')).join('')
}

/* ---------- pack shape ---------- */
const W = 2.2
const H = 3.7
const TOP = H / 2
const TEAR = TOP - 0.42
const CRIMP = 0.2
const NX = 150
const GRAB = TEAR - 0.75
const edge = (x) => TEAR + noise(x * 8 + 3) * 0.02 + noise(x * 29) * 0.011

function surface(x, y) {
  const u = Math.abs(x / (W / 2))
  const v = Math.abs(y / (TOP - CRIMP))
  if (v >= 1) return 0.012 + Math.sin(x * 74) * 0.009
  const pillow = 0.25 * Math.max(0, 1 - u ** 2.6) ** 0.62 * Math.max(0, 1 - v ** 3) ** 0.62
  const near = Math.exp(-(1 - v) * 5.5)
  const side = Math.exp(-(1 - u) * 7)
  const folds = noise(x * 6.5 + (y > 0 ? 0 : 40)) * 0.05 * near + noise(x * 14 + y * 1.3) * 0.018 * near
  const creases = noise(y * 5 + x * 2.2) * 0.02 * side + noise((x + y * 0.6) * 3.1) * 0.012
  return Math.max(0.012, pillow + (folds + creases) * smooth(1, 0.93, v) * smooth(1, 0.94, u))
}

/* ---------- printed artwork ---------- */
const CW = 1000
const CH = 1400

function arrowHead(path, x, y, dir, s) {
  path.moveTo(x + Math.cos(dir + 2.42) * s, y + Math.sin(dir + 2.42) * s)
  path.lineTo(x, y)
  path.lineTo(x + Math.cos(dir - 2.42) * s, y + Math.sin(dir - 2.42) * s)
}
// one symbol per pack, in four states: broken, becoming, whole, unfinished.
// The unfinished state is dashed, so its arrowheads are separate solid paths.
const headPath = (i, body) => (i === 3 ? Object.assign(new Path2D(), { solid: true }) : body)
const MOTIFS = {
  loop(i) {
    const p = new Path2D()
    const head = headPath(i, p)
    const a = -Math.PI * 0.32
    const dir = a - Math.PI / 2 - 0.12
    p.arc(0, 0, 185, a, a + [0.85, 1.25, 1.58, 1.58][i] * Math.PI)
    arrowHead(head, Math.cos(a) * 185 + Math.cos(dir) * 42, Math.sin(a) * 185 + Math.sin(dir) * 42, dir, i === 3 ? 84 : 113)
    return head === p ? [p] : [p, head]
  },
  link(i) {
    const ring = (cx, cy) => {
      const p = new Path2D()
      const r = new Path2D()
      r.roundRect(-145, -76, 290, 152, 76)
      p.addPath(r, new DOMMatrix().translate(cx, cy).rotate(-35))
      return p
    }
    if (i === 0) {
      const p = new Path2D()
      const half = new Path2D()
      half.moveTo(60, -76)
      half.lineTo(-70, -76)
      half.arc(-70, 0, 76, -Math.PI / 2, Math.PI / 2, true)
      half.lineTo(10, 76)
      p.addPath(half, new DOMMatrix().rotate(-35))
      return [p]
    }
    return i === 1 ? [ring(0, 0)] : [ring(-84, 59), ring(84, -59)]
  },
  // a magnifier, not a tick: the submission is under review, not approved
  lens(i) {
    const ring = new Path2D()
    const a = Math.PI / 4
    ring.arc(-42, -42, 158, a, a + [0.8, 1.4, 2, 2][i] * Math.PI)
    const handle = new Path2D()
    handle.moveTo(84, 84)
    handle.lineTo(200, 200)
    return i < 2 ? [ring] : [ring, handle]
  },
  fork(i) {
    const p = new Path2D()
    p.moveTo(0, 225)
    p.lineTo(0, i === 0 ? -200 : -190)
    if (i > 0) {
      for (const s of [-1, 1]) {
        p.moveTo(0, 160)
        p.bezierCurveTo(0, 20, 190 * s, 60, 190 * s, -120)
      }
    }
    const head = headPath(i, p)
    if (i > 1) for (const [x, y] of [[-190, -140], [0, -215], [190, -140]]) arrowHead(head, x, y, -Math.PI / 2, i === 3 ? 64 : 84)
    return head === p ? [p] : [p, head]
  },
  trip(i) {
    const out = new Path2D()
    const back = new Path2D()
    const outHead = headPath(i, out)
    const backHead = headPath(i, back)
    const s = i === 3 ? 76 : 100
    out.moveTo(-200, -95)
    out.lineTo(190, -95)
    arrowHead(outHead, 205, -95, 0, s)
    back.moveTo(200, 95)
    back.lineTo(i === 1 ? 20 : -190, 95)
    if (i > 1) arrowHead(backHead, -205, 95, Math.PI, s)
    if (i === 0) return [out]
    return i === 3 ? [out, back, outHead, backHead] : [out, back]
  },
}
const TUBE = { loop: 84, link: 62, lens: 70, fork: 58, trip: 70 }

export function createPack(host, stageEl, { pack, fonts, reduced, onCard, onLost }) {
  const { inter, mono } = fonts
  const color = pack.color
  const deep = mix(color, '#000000', 0.32)
  const bright = mix(color, '#ffffff', 0.24)
  const cards = pack.cards
  const Q = Math.min(innerWidth, innerHeight) < 600 ? 0.5 : 1 // half-size textures on phones

  const el = document.createElement('canvas')
  el.className = 'pack-gl'
  el.setAttribute('aria-hidden', 'true')
  host.prepend(el)
  const abort = new AbortController()
  const { signal } = abort

  const canvas = (w, h, q = Q) => {
    const c = document.createElement('canvas')
    c.width = w * q
    c.height = h * q
    const g = c.getContext('2d')
    g.scale(q, q)
    return [c, g]
  }
  const fit = (g, text, weight, size, max, tracking) => {
    g.letterSpacing = `${size * tracking}px`
    g.font = `${weight} ${size}px ${inter}`
    const w = g.measureText(text).width
    if (w > max) {
      size *= max / w
      g.letterSpacing = `${size * tracking}px`
      g.font = `${weight} ${size}px ${inter}`
    }
    return size
  }
  const drawMotif = (g, i, x, y, scale) => {
    const w = TUBE[pack.motif]
    const dark = mix(color, '#000000', 0.42)
    const mid = mix(color, '#ffffff', 0.32)
    const light = mix(color, '#ffffff', 0.88)
    g.save()
    g.translate(x, y)
    g.scale(scale, scale)
    g.lineCap = g.lineJoin = 'round'
    for (const path of MOTIFS[pack.motif](i)) {
      if (i === 3) {
        g.lineCap = path.solid ? 'round' : 'butt'
        g.setLineDash(path.solid ? [] : [46, 32])
        g.strokeStyle = light
        g.lineWidth = 30
        g.stroke(path)
        continue
      }
      for (let n = 0; n < 16; n++) {
        const k = n / 15
        g.save()
        g.translate(-k * w * 0.17, -k * w * 0.17)
        if (n === 0) {
          g.shadowColor = 'rgba(20,10,5,.4)'
          g.shadowBlur = w * 0.6 * scale * Q
          g.shadowOffsetY = w * 0.3 * scale * Q
        }
        g.strokeStyle = k < 0.55 ? mix(dark, mid, k / 0.55) : mix(mid, light, (k - 0.55) / 0.45)
        g.lineWidth = w * (1 - k * 0.86)
        g.stroke(path)
        g.restore()
      }
    }
    g.restore()
  }

  function packArt(kind) {
    const w = 1100
    const h = 1850
    const [c, g] = canvas(w, h)
    const yOf = (y) => (0.5 - y / H) * h
    if (kind === 'inside') {
      g.fillStyle = '#d9d5d0'
      g.fillRect(0, 0, w, h)
    } else {
      const bg = g.createRadialGradient(w / 2, h * 0.58, 60, w / 2, h * 0.55, h * 0.62)
      bg.addColorStop(0, bright)
      bg.addColorStop(0.55, color)
      bg.addColorStop(1, deep)
      g.fillStyle = bg
      g.fillRect(0, 0, w, h)
      g.fillStyle = 'rgba(0,0,0,.2)'
      g.fillRect(0, 0, w, yOf(TOP - CRIMP))
      g.fillRect(0, h - yOf(TOP - CRIMP), w, h)
      const ty = yOf(TEAR)
      g.strokeStyle = 'rgba(255,255,255,.75)'
      g.lineWidth = 3
      g.setLineDash([16, 14])
      g.beginPath()
      g.moveTo(24, ty)
      g.lineTo(w - 24, ty)
      g.stroke()
      g.setLineDash([])
      if (kind === 'front') {
        g.fillStyle = '#fff'
        g.font = `400 30px ${mono}`
        g.fillText('TEAR HERE \u2192', 66, ty - 30)
        g.textAlign = 'center'
        fit(g, pack.name, 500, 224, w - 130, -0.05)
        g.fillText(pack.name, w / 2 - 5, ty + 268)
        g.letterSpacing = '0px'
        drawMotif(g, 2, w / 2, h * 0.6, 1.36)
        g.font = `400 34px ${mono}`
        g.fillText(`${pack.company}, ${pack.year}`, w / 2, h - 226)
        g.fillText('Four cards', w / 2, h - 176)
      }
    }
    // crimped edge
    g.globalCompositeOperation = 'destination-out'
    g.fillStyle = '#000'
    const n = 44
    const d = 16
    for (const top of [true, false]) {
      g.beginPath()
      g.moveTo(0, top ? -2 : h + 2)
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * w
        g.lineTo(x, top ? 0 : h)
        if (i < n) g.lineTo(x + w / n / 2, top ? d : h - d)
      }
      g.lineTo(w, top ? -2 : h + 2)
      g.closePath()
      g.fill()
    }
    return c
  }

  function rings(g, x, y, from, step, count) {
    for (let k = 0; k < count; k++) {
      g.beginPath()
      g.arc(x, y, from + k * step, 0, 7)
      g.stroke()
    }
  }
  function cardFace(i) {
    const d = cards[i]
    const [c, g] = canvas(CW, CH)
    const [m, q] = canvas(CW, CH) // r iridescence, g roughness, b metalness
    const field = (k) => {
      k.beginPath()
      k.roundRect(44, 44, CW - 88, 840, 44)
      k.clip()
    }
    g.fillStyle = '#fdfcfc'
    g.fillRect(0, 0, CW, CH)
    q.fillStyle = 'rgb(0,150,0)'
    q.fillRect(0, 0, CW, CH)
    const bg = g.createLinearGradient(0, 40, CW, 900)
    bg.addColorStop(0, mix(color, '#ffffff', 0.32))
    bg.addColorStop(0.5, mix(color, '#ffffff', 0.06))
    bg.addColorStop(1, mix(color, '#000000', 0.18))
    g.save()
    field(g)
    g.fillStyle = bg
    g.fillRect(0, 0, CW, CH)
    g.lineWidth = 3
    g.strokeStyle = 'rgba(255,255,255,.17)'
    rings(g, CW / 2, 470, 300, 34, 9)
    drawMotif(g, i, CW / 2, 490, 1)
    g.restore()
    q.save()
    field(q)
    q.fillStyle = 'rgb(200,95,95)'
    q.fillRect(0, 0, CW, CH)
    q.lineWidth = 3
    q.strokeStyle = 'rgb(255,40,200)'
    rings(q, CW / 2, 470, 300, 34, 9)
    q.restore()
    g.fillStyle = '#fff'
    g.font = `400 34px ${mono}`
    g.fillText(d.kicker, 92, 124)
    g.textAlign = 'right'
    g.fillText(`${i + 1}/${cards.length}`, CW - 92, 124)
    g.textAlign = 'left'
    g.fillStyle = '#000'
    fit(g, d.big, 400, 112, CW - 150, -0.045)
    g.fillText(d.big, 72, 1046)
    g.letterSpacing = '0px'
    g.fillStyle = '#44403b'
    g.font = `400 44px ${inter}`
    let line = ''
    let y = 1138
    for (const word of d.line.split(' ')) {
      if (line && g.measureText(line + word).width > CW - 170) {
        g.fillText(line.trim(), 76, y)
        y += 60
        line = ''
      }
      line += word + ' '
    }
    g.fillText(line.trim(), 76, y)
    g.font = `400 30px ${mono}`
    g.fillText(`${pack.name}, ${pack.company}`, 76, CH - 68)
    return [c, m]
  }
  function cardBack() {
    const [c, g] = canvas(CW, CH)
    g.fillStyle = '#fdfcfc'
    g.fillRect(0, 0, CW, CH)
    g.save()
    g.beginPath()
    g.roundRect(44, 44, CW - 88, CH - 88, 44)
    g.clip()
    g.fillStyle = '#ebe8e4'
    g.fillRect(0, 0, CW, CH)
    g.strokeStyle = '#a59f97'
    g.lineWidth = 3
    rings(g, CW / 2, CH / 2, 150, 36, 20)
    g.restore()
    g.fillStyle = '#000'
    g.font = `300 150px ${inter}`
    g.letterSpacing = '-6px'
    g.textAlign = 'center'
    g.fillText('RN', CW / 2, CH / 2 + 52)
    return c
  }

  /* ---------- scene ---------- */
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true })
  } catch (err) {
    el.remove()
    throw err
  }
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 0.92
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 60)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.03)
  pmrem.dispose()
  scene.environment = envTarget.texture
  scene.environmentIntensity = 0.62
  const key = new THREE.DirectionalLight('#fff6ee', 1.25)
  key.position.set(-3, 5, 6)
  const rim = new THREE.DirectionalLight('#ffffff', 0.45)
  rim.position.set(5, 1, 3)
  scene.add(key, rim)

  const textures = []
  const texture = (c, srgb = true) => {
    const t = new THREE.CanvasTexture(c)
    if (srgb) t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    t.onUpdate = () => {
      t.onUpdate = null
      c.width = c.height = 0 // free the source once uploaded
    }
    textures.push(t)
    return t
  }

  function sheet(isStrip, side, tex, inside) {
    const ny = isStrip ? 18 : 130
    const n = (NX + 1) * (ny + 1)
    const geo = new THREE.BufferGeometry()
    const rest = new Float32Array(n * 3)
    const uv = new Float32Array(n * 2)
    const idx = []
    for (let j = 0, k = 0; j <= ny; j++) {
      for (let i = 0; i <= NX; i++, k++) {
        const x = (i / NX - 0.5) * W
        const y = isStrip ? lerp(edge(x), TOP, j / ny) : lerp(-TOP, edge(x), j / ny)
        rest.set([x, y, surface(x, y) * side], k * 3)
        uv.set([x / W + 0.5, y / H + 0.5], k * 2)
        if (i < NX && j < ny) {
          const c = k + NX + 1
          idx.push(k, k + 1, c + 1, k, c + 1, c)
        }
      }
    }
    geo.setAttribute('position', new THREE.BufferAttribute(rest.slice(), 3))
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    geo.setIndex(idx)
    geo.computeVertexNormals()
    const foil = { roughness: 0.3, metalness: 0.62, alphaTest: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.25 }
    const front = side > 0
    const out = new THREE.MeshPhysicalMaterial({ ...foil, map: tex, side: front ? THREE.FrontSide : THREE.BackSide })
    const inn = new THREE.MeshPhysicalMaterial({ ...foil, map: inside, metalness: 0.85, side: front ? THREE.BackSide : THREE.FrontSide })
    const g = new THREE.Group()
    for (const m of [out, inn]) {
      const mesh = new THREE.Mesh(geo, m)
      mesh.frustumCulled = false
      g.add(mesh)
    }
    return { g, geo, rest, side }
  }

  function shadowTexture() {
    const [c, g] = canvas(360, 480, 1)
    g.shadowColor = 'rgba(58,40,30,.5)'
    g.shadowBlur = 58
    g.shadowOffsetX = 1000
    g.fillStyle = '#000'
    g.fillRect(80 - 1000, 80, 200, 320)
    return texture(c)
  }
  const shadowMap = shadowTexture()
  const shadowMat = () =>
    new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false, toneMapped: false })

  const packGroup = new THREE.Group()
  const cardGroup = new THREE.Group()
  const stripGroup = new THREE.Group()
  const frontTex = texture(packArt('front'))
  const rearTex = texture(packArt('back'))
  const insideTex = texture(packArt('inside'))
  const body = [sheet(false, 1, frontTex, insideTex), sheet(false, -1, rearTex, insideTex)]
  const strip = [sheet(true, 1, frontTex, insideTex), sheet(true, -1, rearTex, insideTex)]
  body.forEach((s) => packGroup.add(s.g))
  strip.forEach((s) => stripGroup.add(s.g))

  // torn paper edge, revealed behind the tear front
  const fringe = (() => {
    const pos = []
    const idx = []
    for (let i = 0; i <= NX; i++) {
      const x = (i / NX - 0.5) * W
      const e = edge(x)
      const z = surface(x, e) + 0.006
      pos.push(x, e - 0.012, z, x, e + 0.012 + Math.abs(noise(x * 60)) * 0.022, z)
      if (i < NX) {
        const a = i * 2
        idx.push(a, a + 2, a + 3, a, a + 3, a + 1)
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#fff8f3', roughness: 0.9, side: THREE.DoubleSide }))
    m.frustumCulled = false
    return m
  })()
  packGroup.add(fringe, stripGroup)

  const backTex = texture(cardBack())
  const cardMeshes = cards.map((_, i) => {
    const w = 1.9
    const h = 2.66
    const r = 0.11
    const s = new THREE.Shape()
    s.moveTo(-w / 2 + r, -h / 2)
    s.lineTo(w / 2 - r, -h / 2)
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
    s.lineTo(w / 2, h / 2 - r)
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2)
    s.lineTo(-w / 2 + r, h / 2)
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r)
    s.lineTo(-w / 2, -h / 2 + r)
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)
    const face = new THREE.ShapeGeometry(s, 12)
    const uv = face.attributes.uv
    const ps = face.attributes.position
    for (let k = 0; k < uv.count; k++) uv.setXY(k, ps.getX(k) / w + 0.5, ps.getY(k) / h + 0.5)
    const [art, orm] = cardFace(i)
    const o = texture(orm, false)
    const front = new THREE.Mesh(
      face,
      new THREE.MeshPhysicalMaterial({
        map: texture(art), roughnessMap: o, metalnessMap: o, roughness: 1, metalness: 1,
        iridescenceMap: o, iridescence: 0.75, iridescenceIOR: 1.5, iridescenceThicknessMinimum: 180, iridescenceThicknessMaximum: 520,
        clearcoat: 0.22, clearcoatRoughness: 0.3,
      }),
    )
    const back = new THREE.Mesh(face, new THREE.MeshPhysicalMaterial({ map: backTex, roughness: 0.7, color: '#e9e5e0' }))
    const core = new THREE.Mesh(
      new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false, curveSegments: 12 }),
      new THREE.MeshStandardMaterial({ color: '#ebe8e4', roughness: 0.8 }),
    )
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.9), shadowMat())
    core.position.z = -0.006
    front.position.z = 0.0075
    back.position.z = -0.0075
    back.rotation.y = Math.PI
    shade.position.set(0.05, -0.08, -0.05)
    const g = new THREE.Group()
    g.add(core, front, back, shade)
    g.userData.shade = shade.material
    cardGroup.add(g)
    return g
  })
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.96, 5.4), shadowMat())
  shadow.position.set(0.16, -0.3, -0.8)
  shadow.renderOrder = -1
  const stage = new THREE.Group()
  stage.add(shadow, packGroup, cardGroup)
  scene.add(stage)

  /* ---------- state ---------- */
  let p = 0
  let pTarget = 0
  let mouth = 0
  let state = 'sealed'
  let order = cards.map((_, i) => i)
  let bodyDirty = true
  let drag = null
  let gen = 0
  let last = 0
  let lastP = -1
  let raf = 0
  let visible = true
  let dead = false
  let frames = 0
  const base = { y: 0, rot: 0 }
  const tilt = { x: 0, y: 0, tx: 0, ty: 0, cx: -1, cy: -1 }
  const tweens = new Set()

  function wake() {
    if (raf || dead) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  function tween(dur, fn, { delay = 0, ease = outCubic } = {}) {
    wake()
    if (reduced) {
      fn(1)
      return Promise.resolve()
    }
    return new Promise((done) => tweens.add({ t: -delay, dur, fn, ease, done, gen }))
  }

  function updateBody() {
    for (const s of body) {
      const a = s.geo.attributes.position.array
      for (let k = 0; k < a.length; k += 3) {
        const y = s.rest[k + 1]
        const u = s.rest[k] / (W / 2)
        const open = mouth * (1 - u * u)
        a[k + 2] = s.rest[k + 2] + open * 0.2 * Math.exp(-(TEAR - y) * 1.7) * s.side
        a[k + 1] = y - (s.side > 0 ? open * 0.05 * Math.exp(-(TEAR - y) * 6) : 0)
      }
      s.geo.attributes.position.needsUpdate = true
      s.geo.computeVertexNormals()
    }
  }
  // peel: everything left of the tear front rolls about an axis tipped toward the viewer
  const LY = 0.86
  const LZ = 0.51
  const TH = 2.15
  function updateStrip() {
    const front = -W / 2 + p * W
    const r = 0.3 + p * 0.16
    for (const s of strip) {
      const a = s.geo.attributes.position.array
      for (let k = 0; k < a.length; k += 3) {
        const x = s.rest[k]
        const y = s.rest[k + 1]
        const z = s.rest[k + 2]
        const d = front - x
        if (d <= 0) {
          a[k] = x
          a[k + 1] = y
          a[k + 2] = z
          continue
        }
        const th = Math.min(d / r, TH)
        const c = Math.cos(th)
        const sn = Math.sin(th)
        const over = Math.max(0, d - r * TH)
        const along = r * sn + over * c
        const lift = r * (1 - c) + over * sn
        const wy = y - TEAR
        const l = wy * LY + z * LZ
        const n = -wy * LZ + z * LY
        a[k] = front - along + l * sn
        a[k + 1] = TEAR + lift * LY + l * c * LY - n * LZ
        a[k + 2] = lift * LZ + l * c * LZ + n * LY
      }
      s.geo.attributes.position.needsUpdate = true
      s.geo.computeVertexNormals()
    }
    fringe.geometry.setDrawRange(0, Math.floor(clamp(p) * NX) * 6)
  }

  function layout() {
    const view = el.getBoundingClientRect()
    const box = stageEl.getBoundingClientRect()
    const { width: w, height: h } = view
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const px = Math.min(box.height * (innerWidth < 860 ? 0.72 : 0.68), 580, box.width * 0.72 * (H / W))
    const viewH = (H * h) / px
    const dist = viewH / 2 / Math.tan((camera.fov * Math.PI) / 360)
    camera.position.set(0, 0, dist)
    camera.far = dist + 20
    camera.updateProjectionMatrix()
    stage.position.set(
      ((box.left - view.left + box.width / 2) / w - 0.5) * viewH * camera.aspect,
      -((box.top - view.top + box.height / 2) / h - 0.5) * viewH,
      0,
    )
    wake()
  }

  /* ---------- choreography ---------- */
  const slot = (k) => ({ x: -0.3 + k * 0.26, y: -k * 0.02, z: 0.5 - k * 0.16, ry: 0.1, rz: 0.035 - k * 0.07, s: 1.2 - k * 0.035 })
  const inPack = (k) => ({ x: 0, y: -0.16, z: 0.018 - k * 0.016, ry: Math.PI, rz: 0, s: 1 })
  const place = (m, s) => {
    m.position.set(s.x, s.y, s.z)
    m.rotation.set(0, s.ry, s.rz)
    m.scale.setScalar(s.s)
  }
  const read = (m) => ({ x: m.position.x, y: m.position.y, z: m.position.z, ry: m.rotation.y, rz: m.rotation.z, s: m.scale.x })
  const blend = (a, b, t) => Object.fromEntries(Object.keys(a).map((k) => [k, lerp(a[k], b[k], t)]))

  function seal(animate = true) {
    gen++
    tweens.clear()
    p = pTarget = mouth = 0
    order = cards.map((_, i) => i)
    state = 'sealed'
    drag = null
    base.y = base.rot = 0
    packGroup.visible = stripGroup.visible = true
    stripGroup.position.set(0, 0, 0)
    stripGroup.rotation.set(0, 0, 0)
    cardMeshes.forEach((m, k) => {
      place(m, inPack(k))
      m.visible = false
    })
    bodyDirty = true
    lastP = -1
    onCard(-1)
    if (animate) tween(0.75, (t) => { base.y = lerp(5, 0, t) }, { ease: outBack })
    wake()
  }

  async function open() {
    if (state !== 'sealed' && state !== 'dragging') return
    state = 'opening'
    const from = p
    const g = gen
    await tween(0.12 + (1 - from) * 0.55, (t) => { p = pTarget = lerp(from, 1.06, t) }, { ease: from > 0.3 ? outCubic : inOut })
    if (g !== gen) return
    // the strip leaves with the hand, the mouth relaxes open
    tween(0.85, (t) => {
      stripGroup.position.set(t * 1.7, 0.9 * Math.sin(t * 2.2) - t * t * 6.5, t * 1.4)
      stripGroup.rotation.set(t * 1.6, t * 0.8, -t * 2.6)
    }, { ease: linear }).then(() => { if (g === gen) stripGroup.visible = false })
    cardMeshes.forEach((m) => { m.visible = true })
    tween(0.45, (t) => {
      mouth = t
      bodyDirty = true
    }, { ease: outBack })
    tween(0.8, (t) => {
      cardMeshes.forEach((m, k) => { m.position.y = -0.16 + t * (1.62 - k * 0.09) })
    }, { delay: 0.14, ease: inOut })
    await tween(0.8, (t) => { base.y = -t * 0.75 }, { delay: 0.14, ease: inOut })
    if (g !== gen) return
    tween(0.5, (t) => {
      base.y = -0.75 - t * 6.5
      base.rot = t * 0.22
    }, { ease: inCubic }).then(() => { if (g === gen) packGroup.visible = false })
    onCard(0)
    await Promise.all(cardMeshes.map((m, k) => {
      const a = read(m)
      const b = slot(k)
      return tween(0.85, (t) => {
        const s = blend(a, b, t)
        s.z += Math.sin(Math.min(1, t) * Math.PI) * 0.9
        place(m, s)
      }, { delay: 0.1 + k * 0.07 })
    }))
    if (g === gen) state = 'open'
  }

  async function turn(dir) {
    if (state !== 'open') return
    state = 'turning'
    const g = gen
    const mover = dir > 0 ? order[0] : order[order.length - 1]
    order = dir > 0 ? [...order.slice(1), mover] : [mover, ...order.slice(0, -1)]
    onCard(order[0])
    await Promise.all(order.map((id, k) => {
      const m = cardMeshes[id]
      const a = read(m)
      const b = slot(k)
      return tween(0.55, (t) => {
        const s = blend(a, b, t)
        if (id === mover) {
          const h = Math.sin(t * Math.PI)
          s.x -= h * 2.5
          s.ry += h * 0.75
          s.rz += h * 0.12
        }
        place(m, s)
      }, { ease: inOut })
    }))
    if (g === gen) state = 'open'
  }

  /* ---------- input ---------- */
  const ray = new THREE.Raycaster()
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
  const hit = new THREE.Vector3()
  function local(e) {
    const v = el.getBoundingClientRect()
    const at = new THREE.Vector2(((e.clientX - v.left) / v.width) * 2 - 1, -((e.clientY - v.top) / v.height) * 2 + 1)
    ray.setFromCamera(at, camera)
    if (!ray.ray.intersectPlane(plane, hit)) return { x: 99, y: 99 }
    return { x: hit.x - stage.position.x, y: hit.y - stage.position.y }
  }
  const over = (q) => Math.abs(q.x) < W / 2 + 0.15 && Math.abs(q.y) < H / 2 + 0.2

  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return
    const q = local(e)
    if (!over(q)) return
    drag = { x: q.x, sx: e.clientX, sy: e.clientY, moved: false, p0: p, top: q.y > GRAB, open: state === 'open' }
    el.setPointerCapture(e.pointerId)
    if (state === 'sealed') state = 'dragging'
    wake()
  }, { signal })
  addEventListener('pointermove', (e) => {
    if (e.clientX === tilt.cx && e.clientY === tilt.cy) return
    tilt.cx = e.clientX
    tilt.cy = e.clientY
    const q = local(e)
    tilt.tx = clamp(q.x / 2, -1, 1)
    tilt.ty = clamp(q.y / 2.4, -1, 1)
    el.style.cursor = drag ? 'grabbing' : over(q) ? (state === 'sealed' && q.y > GRAB ? 'grab' : 'pointer') : ''
    wake()
    if (!drag) return
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true
    if (state === 'dragging' && drag.top && drag.moved) {
      pTarget = clamp(drag.p0 + (q.x - drag.x) / (W * 0.92))
      if (pTarget > 0.86) {
        drag = null
        open()
      }
    }
  }, { signal })
  const release = (e) => {
    if (!drag) return
    const d = drag
    const dx = e.clientX - d.sx
    drag = null
    wake()
    if (d.open) {
      if (e.type !== 'pointerup') return
      if (!d.moved) turn(1)
      else if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1)
      return
    }
    if (state !== 'dragging') return
    if ((e.type === 'pointerup' && !d.moved) || pTarget > 0.6) {
      open()
      return
    }
    state = 'sealed' // let go early: it lies back down
    pTarget = 0
  }
  addEventListener('pointerup', release, { signal })
  addEventListener('pointercancel', release, { signal })
  addEventListener('resize', layout, { signal })
  el.addEventListener('webglcontextlost', () => {
    const at = state === 'open' || state === 'turning' ? order[0] : -1
    destroy()
    onLost(at)
  }, { signal })
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible) wake()
  })
  seen.observe(el)

  /* ---------- loop ---------- */
  function frame(now) {
    raf = 0
    if (dead) return
    const dt = clamp((now - last) / 1000, 0, 0.033)
    last = now
    for (const w of [...tweens]) {
      if (w.gen !== gen) {
        tweens.delete(w)
        continue
      }
      w.t += dt
      if (w.t < 0) continue
      const k = clamp(w.t / w.dur)
      w.fn(w.ease(k))
      if (k === 1) {
        tweens.delete(w)
        w.done()
      }
    }
    if (state === 'dragging' || state === 'sealed') {
      p += (pTarget - p) * (reduced ? 1 : 1 - Math.exp(-dt * (state === 'dragging' ? 24 : 9)))
      if (Math.abs(pTarget - p) < 5e-4) p = pTarget
    }
    if (p !== lastP) {
      updateStrip()
      lastP = p
    }
    if (bodyDirty) {
      updateBody()
      bodyDirty = false
    }
    const ease = reduced ? 0 : 1 - Math.exp(-dt * 7)
    tilt.x += (tilt.tx - tilt.x) * ease
    tilt.y += (tilt.ty - tilt.y) * ease
    const pull = state === 'dragging' ? p : 0
    packGroup.position.y = base.y
    packGroup.rotation.set(-tilt.y * 0.1, tilt.x * 0.2 + pull * 0.05, base.rot + (pull ? Math.sin(p * 46) * 0.0035 : 0) - pull * 0.025)
    const inside = state === 'sealed' || state === 'dragging' || (state === 'opening' && packGroup.visible && base.y > -0.8)
    cardGroup.rotation.set(-tilt.y * (inside ? 0.1 : 0.2), tilt.x * (inside ? 0.2 : 0.32), 0)
    shadow.material.opacity = clamp(1 - Math.abs(base.y) / 2.2)
    shadow.position.y = base.y - 0.3
    for (const m of cardMeshes) m.userData.shade.opacity = clamp((m.scale.x - 1) / 0.08) * 0.34
    if (visible) {
      renderer.render(scene, camera)
      frames++
    }
    const settled =
      !tweens.size && !drag && !bodyDirty && p === lastP && (state === 'opening' || p === pTarget) &&
      (reduced || Math.hypot(tilt.tx - tilt.x, tilt.ty - tilt.y) < 2e-3)
    if (!settled && !raf) raf = requestAnimationFrame(frame)
  }

  function destroy() {
    if (dead) return
    dead = true
    abort.abort()
    seen.disconnect()
    cancelAnimationFrame(raf)
    tweens.clear()
    scene.traverse((o) => {
      o.geometry?.dispose()
      o.material?.dispose()
    })
    textures.forEach((t) => t.dispose())
    envTarget.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    el.remove()
  }

  seal(false)
  layout()
  // Draw the cards once, unseen inside the pack, so their textures and shaders
  // are ready before the first tear instead of loading in the middle of it.
  textures.forEach((t) => renderer.initTexture(t))
  cardMeshes.forEach((m) => { m.visible = true })
  renderer.render(scene, camera)
  cardMeshes.forEach((m) => { m.visible = false })
  return { open, turn, seal, destroy, debug: () => ({ state, p, order, frames, shadow }) }
}
