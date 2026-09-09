import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Instagram, Github, Send } from 'lucide-react'
import { profile, roles, socials } from '../data'
import ThreatGlobe from './ThreatGlobe'

function TikTokIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  )
}

const socialIcon = {
  Instagram: Instagram,
  Telegram: Send,
  GitHub: Github,
  TikTok: TikTokIcon,
}

function useTypewriter(words, { typingSpeed = 80, deletingSpeed = 40, pause = 1600 } = {}) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('typing') // typing | pausing | deleting

  useEffect(() => {
    const current = words[wordIndex]
    let timeout

    if (phase === 'typing') {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed)
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pause)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('deleting'), pause / 3)
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deletingSpeed)
      } else {
        setWordIndex((i) => (i + 1) % words.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timeout)
  }, [text, phase, wordIndex, words, typingSpeed, deletingSpeed, pause])

  return text
}

function TiltPhoto() {
  const ref = useRef(null)
  const [hover, setHover] = useState(false)
  const [dx, setDx] = useState(0)
  const [dy, setDy] = useState(0)

  const handleMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const nx = (e.clientX - cx) / (rect.width / 2)
    const ny = (e.clientY - cy) / (rect.height / 2)
    setDx(nx)
    setDy(ny)
  }

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHover(false)
        setDx(0)
        setDy(0)
      }}
      initial={{ scale: 1 }}
      animate={{
        scale: hover ? 1.06 : 1,
        rotateX: -dy * 10,
        rotateY: dx * 10,
      }}
      transition={{ type: 'spring', stiffness: 250, damping: 18 }}
      style={{ transformPerspective: 900 }}
      className="relative cursor-grab active:cursor-grabbing"
    >
      <div className="relative isolate">
        <div className="absolute -inset-10 rounded-3xl bg-accent/25 blur-3xl" style={{ opacity: hover ? 0.7 : 0.3 }} />
        <div className="relative h-80 w-72 sm:h-96 sm:w-80 md:h-[26rem] md:w-[22rem]">
          <div className="hero-photo absolute inset-0">
            <img
              src="/sibbbb-removed.png"
              alt={profile.name}
              className="h-full w-full object-contain object-top"
              style={{ transform: `translate(${dx * 6}px, ${dy * 6}px) scale(1.05)` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const typed = useTypewriter(roles)
  const [quoteBlue, setQuoteBlue] = useState(false)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-6 py-24"
    >
      <ThreatGlobe size={500} className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_auto_1fr] lg:gap-8"
      >
        {/* Kolom Kiri — Teks sambutan + tombol resume */}
        <motion.div variants={item} className="text-center lg:text-left">
          <motion.p
            variants={item}
            className="mb-3 font-display text-2xl font-semibold text-accent-soft sm:text-3xl"
          >
            Hi, I&apos;m
          </motion.p>
          <motion.h1
            variants={item}
            className="text-gradient font-display text-5xl font-bold leading-[1.05] sm:text-6xl md:text-7xl"
          >
            {profile.name}
          </motion.h1>
          <motion.div variants={item} className="mt-5 h-9 font-display text-xl text-accent-soft sm:text-2xl">
            {typed}
            <span className="ml-1 inline-block w-[2px] animate-pulse bg-accent-soft align-middle" style={{ height: '1.1em' }} />
          </motion.div>
          <motion.div variants={item} className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
            {socials.map((s) => {
              const Icon = socialIcon[s.label] || Instagram
              return (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-space-border bg-space-panel text-space-muted transition-colors hover:border-accent/60 hover:bg-accent/10 hover:text-accent-soft"
                >
                  <Icon size={20} />
                </motion.a>
              )
            })}
          </motion.div>
        </motion.div>

        {/* Kolom Tengah — Foto profil dengan lingkaran/pudar */}
        <motion.div variants={item} className="flex flex-col items-center gap-6">
          <TiltPhoto />
          <motion.p
            variants={item}
            onClick={() => setQuoteBlue((v) => !v)}
            whileHover={{ y: -4 }}
            className={`mt-8 cursor-pointer font-display text-sm italic transition-colors duration-300 hover:text-accent-soft sm:text-base ${
              quoteBlue ? 'text-accent-soft' : 'text-space-muted/80'
            }`}
          >
            &ldquo;semakin diremehkan, semakin senang&rdquo;
          </motion.p>
        </motion.div>

        {/* Kolom Kanan — Deskripsi diri singkat */}
        <motion.div variants={item} className="text-center lg:pl-10 lg:text-left">
          <motion.p
            variants={item}
            className="mx-auto max-w-md text-balance text-space-muted lg:ml-0"
          >
            I am an ethical hacking specializing in web application security and
            network infrastructure. Finding security holes, exploiting weaknesses,
            and closing them before your system becomes a ransomware target. Because
            code leaks, and I catch them.
          </motion.p>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          window.dispatchEvent(new Event('section-transition'))
          setTimeout(() => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }, 150)
        }}
        whileHover={{ scale: 1.15, color: '#5c8dff' }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        className="group absolute bottom-8 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-space-muted"
      >
        <span className="text-xs tracking-wide transition-colors group-hover:text-accent-soft">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  )
}
