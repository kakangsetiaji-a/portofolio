import { useEffect, useRef } from 'react'

// Cinematic hacker terminal background (mirrors the intro concept):
// green & white matrix code rain, glowing abstract digital network of nodes,
// terminal HUD with scanlines & data readouts, and subtle glitch artifacts.
export default function HoloBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let cols = []
    let drops = []
    let speeds = []
    function initRain() {
      const colW = 20
      cols = Math.max(1, Math.floor(w / colW))
      drops = Array(cols).fill(0).map(() => Math.random() * h)
      speeds = Array(cols).fill(0).map(() => 1 + Math.random() * 2.5)
    }

    const resize = () => {
      w = canvas.clientWidth || window.innerWidth
      h = canvas.clientHeight || window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initRain()
    }
    resize()
    window.addEventListener('resize', resize)

    // --- glowing digital network nodes -------------------------------
    const N = 46
    const nodes = []
    for (let i = 0; i < N; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      nodes.push({ theta, phi, r: 110 + Math.random() * 40 })
    }

    // --- floating dust particles -------------------------------------
    const DUST = 70
    const dust = []
    for (let i = 0; i < DUST; i++) {
      dust.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0003,
        vy: (Math.random() - 0.5) * 0.0002 - 0.0003,
        size: Math.random() * 1.6 + 0.4,
        a: Math.random() * 0.6 + 0.2,
        settle: i % 3 === 0,
      })
    }

    // --- circuit / PCB traces (hacker motherboard vibe) ---------------
    const circuits = []
    const segs = Math.floor(Math.min(w, h) / 22)
    for (let i = 0; i < segs; i++) {
      const startX = Math.random() * w
      const startY = Math.random() * h
      const trace = [{ x: startX, y: startY }]
      const steps = 3 + ((Math.random() * 4) | 0)
      for (let s = 0; s < steps; s++) {
        const prev = trace[trace.length - 1]
        if (Math.random() < 0.5) trace.push({ x: prev.x + (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 60), y: prev.y })
        else trace.push({ x: prev.x, y: prev.y + (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 60) })
      }
      circuits.push({ trace, pulse: Math.random() * 6 })
    }

    // --- radar sweep ring (center network sphere) ---------------------
    const radarSweeps = [
      { r0: 130, r1: 190, speed: 0.35, a: 0.05 },
      { r0: 210, r1: 280, speed: 0.22, a: 0.04 },
      { r0: 300, r1: 380, speed: 0.14, a: 0.03 },
    ]

    // --- data packets travelling along network links ------------------
    const packetColor = 'rgba(120,255,190,0.9)'

    const GLYPHS = 'ABCDEF0123456789<>/\\|+=*$#@01'
    // tiny animated terminal windows floating in the background
    const termWindows = []
    for (let i = 0; i < 2; i++) {
      termWindows.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.02,
        vy: (Math.random() - 0.5) * 0.02,
      })
    }

    const start = performance.now()

    const render = (now) => {
      if (w === 0 || h === 0) {
        raf = requestAnimationFrame(render)
        return
      }
      const t = (now - start) / 1000

      // full clear so the page's own black bg shows through (no black stacking)
      ctx.clearRect(0, 0, w, h)

      // --- matrix rain (bright head + fading green tail) -------------
      ctx.font = '13px monospace'
      for (let i = 0; i < cols; i++) {
        const x = i * 20
        const y = drops[i]
        if (y > h) drops[i] = -Math.random() * 200

        const isHead = Math.random() < 0.05
        const bright = isHead ? 'rgba(235,255,240,0.9)' : 'rgba(70,220,150,0.5)'
        ctx.fillStyle = bright
        const gl = GLYPHS[(Math.random() * GLYPHS.length) | 0]
        ctx.fillText(gl, x, y)

        // faint residue above the head
        ctx.fillStyle = 'rgba(90,240,165,0.16)'
        ctx.fillText(gl, x, y - 18)
        ctx.fillText(gl, x, y - 36)

        drops[i] += speeds[i]
      }

      // --- terminal HUD frame ----------------------------------------
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(110,255,170,0.22)'
      const m = 26
      const L = 34
      const corners = [
        [m, m, 1, 1],
        [w - m, m, -1, 1],
        [m, h - m, 1, -1],
        [w - m, h - m, -1, -1],
      ]
      for (const [cx, cy, dx, dy] of corners) {
        ctx.beginPath()
        ctx.moveTo(cx + dx * L, cy)
        ctx.lineTo(cx, cy)
        ctx.lineTo(cx, cy + dy * L)
        ctx.stroke()
      }

      ctx.fillStyle = 'rgba(110,255,170,0.28)'
      ctx.fillRect(0, 0, w, 2)
      ctx.fillRect(0, h - 2, w, 2)

      // --- HUD readout text ------------------------------------------
      ctx.font = '11px monospace'
      ctx.fillStyle = 'rgba(110,255,170,0.6)'
      ctx.fillText('> init secure.cpp  ...  OK', 44, 44)
      ctx.textAlign = 'right'
      ctx.fillText(`[ session ${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')} ]`, w - 44, 44)
      ctx.textAlign = 'left'

      ctx.fillStyle = 'rgba(110,255,170,0.45)'
      const f = (Math.random() * 90 + 1).toFixed(1)
      ctx.fillText(`> sudo scan ${f} GHz :: pkts ${(Math.random() * 2000).toFixed(0)}`, 44, h - 44)
      ctx.textAlign = 'right'
      ctx.fillText(`${(Math.random() * 1e6).toFixed(0)}`, w - 44, h - 44)
      ctx.textAlign = 'left'

      // blinking terminal cursor (bottom-left prompt)
      if (Math.sin(t * 6) > 0) {
        ctx.fillStyle = 'rgba(140,255,200,0.9)'
        ctx.fillRect(44 + ctx.measureText('> sudo scan 999.9 GHz :: pkts 9999').width + 6, h - 48, 8, 12)
      }

      // --- circuit / PCB traces with moving pulses --------------------
      ctx.lineWidth = 1
      for (const c of circuits) {
        ctx.strokeStyle = 'rgba(90,220,160,0.10)'
        ctx.beginPath()
        ctx.moveTo(c.trace[0].x, c.trace[0].y)
        for (let i = 1; i < c.trace.length; i++) ctx.lineTo(c.trace[i].x, c.trace[i].y)
        ctx.stroke()

        // a glowing pulse travelling along the trace
        const total = c.trace.length - 1
        const tt = ((t + c.pulse) % total)
        const i0 = Math.floor(tt)
        const i1 = Math.min(i0 + 1, total)
        const fr = tt - i0
        const px = c.trace[i0].x + (c.trace[i1].x - c.trace[i0].x) * fr
        const py = c.trace[i0].y + (c.trace[i1].y - c.trace[i0].y) * fr
        ctx.fillStyle = 'rgba(140,255,200,0.7)'
        ctx.beginPath()
        ctx.arc(px, py, 2, 0, Math.PI * 2)
        ctx.fill()

        // routing dot at each bend
        ctx.fillStyle = 'rgba(90,220,160,0.25)'
        for (const pt of c.trace) {
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, 1.6, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // --- radar sweep rings ------------------------------------------
      ctx.lineWidth = 1.2
      for (const sweep of radarSweeps) {
        const rr = sweep.r0 + ((sweep.r1 - sweep.r0) * ((t * sweep.speed) % 1))
        ctx.strokeStyle = `rgba(110,255,170,${sweep.a})`
        ctx.beginPath()
        ctx.arc(w / 2, h / 2, rr, 0, Math.PI * 2)
        ctx.stroke()
      }
      // rotating radar rotor line
      const rotA = t * 0.8
      const rrLen = 320
      const gradRot = ctx.createLinearGradient(w / 2, h / 2, w / 2 + Math.cos(rotA) * rrLen, h / 2 + Math.sin(rotA) * rrLen)
      gradRot.addColorStop(0, 'rgba(110,255,170,0.22)')
      gradRot.addColorStop(1, 'rgba(110,255,170,0)')
      ctx.strokeStyle = gradRot
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(w / 2, h / 2)
      ctx.lineTo(w / 2 + Math.cos(rotA) * rrLen, h / 2 + Math.sin(rotA) * rrLen)
      ctx.stroke()

      // --- glowing digital network sphere ----------------------------
      const rotY = t * 0.18
      const rotX = Math.sin(t * 0.1) * 0.25
      const proj = nodes.map((n) => {
        let x0 = n.r * Math.sin(n.phi) * Math.cos(n.theta)
        let y0 = n.r * Math.sin(n.phi) * Math.sin(n.theta)
        let z0 = n.r * Math.cos(n.phi)
        const x1 = x0 * Math.cos(rotY) + z0 * Math.sin(rotY)
        const z1 = -x0 * Math.sin(rotY) + z0 * Math.cos(rotY)
        const y2 = y0 * Math.cos(rotX) - z1 * Math.sin(rotX)
        const z2 = y0 * Math.sin(rotX) + z1 * Math.cos(rotX)
        return { x: w / 2 + x1, y: h / 2 + y2, z: z2 }
      })

      ctx.lineWidth = 0.6
      for (let i = 0; i < proj.length; i++) {
        for (let j = i + 1; j < proj.length; j++) {
          const dx = proj[i].x - proj[j].x
          const dy = proj[i].y - proj[j].y
          const d = Math.hypot(dx, dy)
          if (d < 90) {
            const a = (1 - d / 90) * 0.11
            const depth = (proj[i].z + proj[j].z) / 2
            ctx.strokeStyle = `rgba(110,255,170,${a * (0.5 + depth / 400)})`
            ctx.beginPath()
            ctx.moveTo(proj[i].x, proj[i].y)
            ctx.lineTo(proj[j].x, proj[j].y)
            ctx.stroke()
          }
        }
      }

      // glowing nodes (smooth glowing dots on the network sphere)
      for (const p of proj) {
        const size = 2.4 + (p.z + 200) / 150
        const alpha = 0.4 * (0.5 + p.z / 400)
        ctx.beginPath()
        ctx.arc(p.x, p.y, size * 2.4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(110,255,170,${alpha * 0.18})`
        ctx.fill()
        ctx.beginPath()
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(215,255,228,${alpha * 0.85})`
        ctx.fill()
      }

      // --- tiny animated terminal windows -----------------------------
      ctx.font = '10px monospace'
      for (const tw of termWindows) {
        tw.x += tw.vx
        tw.y += tw.vy
        if (tw.x < 0 || tw.x > w) tw.vx *= -1
        if (tw.y < 0 || tw.y > h) tw.vy *= -1
        const bw = 170
        const bh = 34
        if (tw.x + bw < 0 || tw.x > w || tw.y + bh < 0 || tw.y > h) continue
        ctx.fillStyle = 'rgba(6,26,18,0.35)'
        ctx.fillRect(tw.x, tw.y, bw, bh)
        ctx.strokeStyle = 'rgba(110,255,170,0.28)'
        ctx.lineWidth = 1
        ctx.strokeRect(tw.x, tw.y, bw, bh)
        const termLine = (Math.random() * 1000).toFixed(0)
        ctx.fillStyle = 'rgba(120,255,190,0.6)'
        ctx.fillText(`root@kali:~# run ${termLine}`, tw.x + 6, tw.y + 13)
        ctx.fillStyle = 'rgba(110,255,170,0.4)'
        ctx.fillText('> decrypting payload ...', tw.x + 6, tw.y + 26)
      }

      // --- dust ------------------------------------------------------
      for (const d of dust) {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0) d.x = 1
        if (d.x > 1) d.x = 0
        if (d.settle) d.y = Math.min(d.y, 0.7)
        if (d.y < 0) d.y = 1
        ctx.beginPath()
        ctx.arc(d.x * w, d.y * h, d.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(160,255,190,${d.a * 0.5})`
        ctx.fill()
      }

      // --- glitch artifacts ------------------------------------------
      if (!reduceMotion && Math.random() < 0.012) {
        const gx = Math.random() * w
        const gy = Math.random() * h
        const gw = 40 + Math.random() * 120
        const gh = 2 + Math.random() * 4
        ctx.fillStyle = 'rgba(110,255,170,0.18)'
        ctx.fillRect(gx, gy, gw, gh)
        ctx.fillStyle = 'rgba(235,255,244,0.15)'
        ctx.fillRect(gx + 20, gy + gh / 2 - 1, gw * 0.5, 1)
      }

      // --- CRT scanline overlay --------------------------------------
      ctx.fillStyle = 'rgba(0,0,0,0.10)'
      for (let y = 0; y < h; y += 4) {
        ctx.fillRect(0, y, w, 1)
      }

      // moving scan bar
      const scanY = (t * 60) % h
      const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40)
      grad.addColorStop(0, 'rgba(110,255,170,0)')
      grad.addColorStop(0.5, 'rgba(110,255,170,0.06)')
      grad.addColorStop(1, 'rgba(110,255,170,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, scanY - 40, w, 80)

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full"
      style={{ width: '100%', height: '100%' }}
    />
  )
}
