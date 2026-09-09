import { useEffect, useRef } from 'react'

// A quiet, continuous starfield: small drifting stars plus a couple of slow
// "shooting stars". This is the one ambient motion layer for the whole page —
// everything else stays still until the user interacts with it.
export default function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let stars = []
    let shootingStars = []
    let frame
    let width, height
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function resize() {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      const count = Math.floor((width * height) / 9000)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.2,
        baseAlpha: Math.random() * 0.6 + 0.25,
        twinkleSpeed: Math.random() * 0.015 + 0.003,
        twinklePhase: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.03,
      }))
    }

    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * width * 0.6 + width * 0.2,
        y: Math.random() * height * 0.3,
        len: Math.random() * 120 + 80,
        speed: Math.random() * 6 + 6,
        angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1),
        life: 1,
      })
    }

    let lastShootingStarTime = 0

    function draw(time) {
      ctx.clearRect(0, 0, width, height)

      // subtle nebula glow blobs
      const g1 = ctx.createRadialGradient(width * 0.2, height * 0.15, 0, width * 0.2, height * 0.15, width * 0.5)
      g1.addColorStop(0, 'rgba(44,103,237,0.10)')
      g1.addColorStop(1, 'rgba(44,103,237,0)')
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, width, height)

      const g2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 0, width * 0.8, height * 0.7, width * 0.45)
      g2.addColorStop(0, 'rgba(124,92,255,0.08)')
      g2.addColorStop(1, 'rgba(124,92,255,0)')
      ctx.fillStyle = g2
      ctx.fillRect(0, 0, width, height)

      for (const s of stars) {
        s.twinklePhase += s.twinkleSpeed
        s.y += s.drift
        if (s.y < 0) s.y = height
        if (s.y > height) s.y = 0
        const alpha = s.baseAlpha + Math.sin(s.twinklePhase) * 0.25
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(230,233,242,${Math.max(0, alpha)})`
        ctx.fill()
      }

      if (!reduceMotion) {
        if (time - lastShootingStarTime > 4500 && Math.random() < 0.01) {
          spawnShootingStar()
          lastShootingStarTime = time
        }

        shootingStars.forEach((s) => {
          const dx = Math.cos(s.angle) * s.speed
          const dy = Math.sin(s.angle) * s.speed
          s.x += dx
          s.y += dy
          s.life -= 0.012

          const tailX = s.x - Math.cos(s.angle) * s.len
          const tailY = s.y - Math.sin(s.angle) * s.len
          const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY)
          grad.addColorStop(0, `rgba(255,255,255,${Math.max(0, s.life)})`)
          grad.addColorStop(1, 'rgba(92,141,255,0)')
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.moveTo(s.x, s.y)
          ctx.lineTo(tailX, tailY)
          ctx.stroke()
        })
        shootingStars = shootingStars.filter((s) => s.life > 0 && s.y < height + 100)
      }

      frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full bg-transparent"
    />
  )
}
