import { useEffect, useRef } from 'react'

export default function ThreatGlobe({ size = 340, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let ctx
    try { ctx = canvas.getContext('2d') } catch { return }
    let w = 0, h = 0, raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = canvas.clientWidth || size
      h = canvas.clientHeight || size
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const R = size * 0.34
    const dots = []
    for (let i = 0; i < 120; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      dots.push({ theta, phi })
    }

    const arcs = []
    const spawnArc = () => {
      if (arcs.length > 8) return
      const a = dots[(Math.random() * dots.length) | 0]
      const b = dots[(Math.random() * dots.length) | 0]
      if (a === b) return
      const colors = [
        ['rgba(255,60,60,0.9)', 'rgba(255,60,60,0.1)'],
        ['rgba(255,180,0,0.9)', 'rgba(255,180,0,0.1)'],
        ['rgba(0,255,140,0.9)', 'rgba(0,255,140,0.1)'],
        ['rgba(0,180,255,0.9)', 'rgba(0,180,255,0.1)'],
      ]
      const c = colors[(Math.random() * colors.length) | 0]
      arcs.push({ a, b, t: 0, speed: 0.8 + Math.random() * 1.2, color: c })
    }

    const start = performance.now()

    const project = (theta, phi, rotY, rotX) => {
      let x0 = R * Math.sin(phi) * Math.cos(theta)
      let y0 = R * Math.sin(phi) * Math.sin(theta)
      let z0 = R * Math.cos(phi)
      const x1 = x0 * Math.cos(rotY) + z0 * Math.sin(rotY)
      const z1 = -x0 * Math.sin(rotY) + z0 * Math.cos(rotY)
      const y2 = y0 * Math.cos(rotX) - z1 * Math.sin(rotX)
      const z2 = y0 * Math.sin(rotX) + z1 * Math.cos(rotX)
      return { x: w / 2 + x1, y: h / 2 + y2, z: z2 }
    }

    const render = (now) => {
      const t = (now - start) / 1000
      ctx.clearRect(0, 0, w, h)

      const rotY = t * 0.3
      const rotX = Math.sin(t * 0.15) * 0.2

      // glow
      const glow = ctx.createRadialGradient(w / 2, h / 2, R * 0.3, w / 2, h / 2, R * 1.8)
      glow.addColorStop(0, 'rgba(0,200,120,0.08)')
      glow.addColorStop(1, 'rgba(0,200,120,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      // latitude
      ctx.lineWidth = 0.5
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = (90 - lat) * Math.PI / 180
        ctx.beginPath()
        ctx.strokeStyle = 'rgba(0,220,130,0.12)'
        let moved = false
        for (let i = 0; i <= 64; i++) {
          const theta = (i / 64) * Math.PI * 2
          const p = project(theta, phi, rotY, rotX)
          if (p.z < 0) continue
          if (!moved) { ctx.moveTo(p.x, p.y); moved = true }
          else ctx.lineTo(p.x, p.y)
        }
        ctx.stroke()
      }

      // longitude
      for (let lon = 0; lon < 360; lon += 30) {
        const theta = lon * Math.PI / 180
        ctx.beginPath()
        ctx.strokeStyle = 'rgba(0,220,130,0.1)'
        let moved = false
        for (let i = 0; i <= 64; i++) {
          const phi = (i / 64) * Math.PI
          const p = project(theta, phi, rotY, rotX)
          if (p.z < 0) continue
          if (!moved) { ctx.moveTo(p.x, p.y); moved = true }
          else ctx.lineTo(p.x, p.y)
        }
        ctx.stroke()
      }

      // dots
      for (const d of dots) {
        const p = project(d.theta, d.phi, rotY, rotX)
        if (p.z < 0) continue
        const a = 0.15 + (p.z / R) * 0.4
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,255,160,${a})`
        ctx.fill()
      }

      // arcs
      if (Math.random() < 0.06) spawnArc()
      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i]
        arc.t += arc.speed / 60
        if (arc.t > 1) { arcs.splice(i, 1); continue }

        const pa = project(arc.a.theta, arc.a.phi, rotY, rotX)
        const pb = project(arc.b.theta, arc.b.phi, rotY, rotX)
        if (pa.z < -20 || pb.z < -20) continue

        const midX = (pa.x + pb.x) / 2
        const midY = (pa.y + pb.y) / 2
        const dx = pb.x - pa.x
        const dy = pb.y - pa.y
        const dist = Math.hypot(dx, dy) || 1
        const cpx = midX + (-dy / dist) * dist * 0.3
        const cpy = midY + (dx / dist) * dist * 0.3

        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.quadraticCurveTo(cpx, cpy, pb.x, pb.y)
        ctx.strokeStyle = arc.color[0].replace('0.9', String((1 - arc.t) * 0.7))
        ctx.lineWidth = 1.5
        ctx.stroke()

        const mt = arc.t
        const mx = (1 - mt) * (1 - mt) * pa.x + 2 * (1 - mt) * mt * cpx + mt * mt * pb.x
        const my = (1 - mt) * (1 - mt) * pa.y + 2 * (1 - mt) * mt * cpy + mt * mt * pb.y
        ctx.beginPath()
        ctx.arc(mx, my, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = arc.color[0]
        ctx.fill()

        if (arc.t > 0.85) {
          const burst = (arc.t - 0.85) / 0.15
          ctx.beginPath()
          ctx.arc(pb.x, pb.y, 4 + burst * 12, 0, Math.PI * 2)
          ctx.strokeStyle = arc.color[1].replace('0.1', String((1 - burst) * 0.4))
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      // outer ring
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, R + 8, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(0,220,130,0.15)'
      ctx.lineWidth = 0.5
      ctx.stroke()

      // scan ring
      const scanAngle = t * 1.2
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, R + 4, scanAngle, scanAngle + 0.6)
      ctx.strokeStyle = 'rgba(0,255,160,0.5)'
      ctx.lineWidth = 1.5
      ctx.stroke()

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [size])

  return (
    <canvas
      ref={ref}
      className={className}
      style={{ width: size, height: size }}
    />
  )
}
