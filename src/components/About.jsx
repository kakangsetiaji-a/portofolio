import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Briefcase } from 'lucide-react'
import { education, experience, profile } from '../data'
import ThreatGlobe from './ThreatGlobe'

function Counter({ value, duration = 1.4 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-10% 0px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) {
      setDisplay(0)
      return
    }
    let start
    let raf
    const step = (ts) => {
      if (start === undefined) start = ts
      const progress = Math.min((ts - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  return <span ref={ref}>{display}</span>
}


const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

function TimelineList({ icon: Icon, title, items }) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-space-text">
        <Icon size={18} className="text-accent-soft" />
        <h3 className="font-display text-lg font-semibold">{title}</h3>
      </div>
      <ol className="space-y-6 border-l border-space-border pl-6">
        {items.map((it) => (
          <li key={it.title} className="relative">
            <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-glow-sm" />
            <p className="text-xs font-medium text-accent-soft">{it.period}</p>
            <p className="mt-1 font-medium text-space-text">{it.title}</p>
            <p className="text-sm text-space-muted">{it.place}</p>
            <p className="mt-1 text-sm text-space-muted/90">{it.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-32">
      <ThreatGlobe size={420} className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <div className="relative z-10">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mb-16 text-center"
      >
        <h2 className="font-display text-3xl font-bold text-space-text sm:text-4xl">Tentang Saya</h2>
        <p className="mx-auto mt-3 max-w-xl text-space-muted">
          Sedikit cerita tentang perjalanan, latar belakang, dan angka-angka di balik layar.
        </p>
      </motion.div>

      <div className="grid gap-16 md:grid-cols-[280px_1fr] md:gap-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col items-center gap-8"
        >
          <ThreatGlobe size={260} className="pointer-events-none" />
          <p className="max-w-xs text-center text-sm text-space-muted">
            {profile.location} 
          </p>
        </motion.div>

        <div className="space-y-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {profile.stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-space-border bg-space-panel/60 px-4 py-5 text-center">
                <p className="font-display text-3xl font-bold text-accent-soft">
                  <Counter value={s.value} />+
                </p>
                <p className="mt-1 text-xs text-space-muted">{s.label}</p>
              </div>
            ))}
          </motion.div>

          <div className="grid gap-12 sm:grid-cols-2">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
              <TimelineList icon={GraduationCap} title="Pendidikan" items={education} />
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
              <TimelineList icon={Briefcase} title="Pengalaman" items={experience} />
            </motion.div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
