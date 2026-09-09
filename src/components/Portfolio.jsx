import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, FolderGit2, Cpu } from 'lucide-react'
import { certificates, projects, techStack } from '../data'
import ThreatGlobe from './ThreatGlobe'

const tabs = [
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'stack', label: 'Tech Stack', icon: Cpu },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

function ProjectsGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {projects.map((p) => (
        <a
          key={p.title}
          href={p.link}
          className="group relative overflow-hidden rounded-2xl border border-space-border bg-space-panel/60 p-6 transition-colors hover:border-accent-soft/60"
        >
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-lg font-semibold text-space-text">{p.title}</h3>
            <ArrowUpRight
              size={18}
              className="shrink-0 text-space-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft"
            />
          </div>
          <p className="mt-2 text-sm text-space-muted">{p.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-space-border px-3 py-1 text-xs text-space-muted"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-glow transition-opacity duration-300 group-hover:opacity-100" />
        </a>
      ))}
    </div>
  )
}

function CertificatesList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {certificates.map((c) => (
        <div
          key={c.title}
          className="flex items-start gap-4 rounded-2xl border border-space-border bg-space-panel/60 p-5"
        >
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-dim text-accent-soft">
            <Award size={16} />
          </span>
          <div>
            <p className="font-medium text-space-text">{c.title}</p>
            <p className="text-sm text-space-muted">
              {c.issuer} · {c.year}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

const toolLogos = [
  { src: '/logos/burp.svg', label: 'Burp Suite' },
  { src: '/logos/nmap.png', label: 'Nmap' },
  { src: '/logos/sqlmap.png', label: 'SQLmap' },
  { src: '/logos/wireshark.svg', label: 'Wireshark' },
  { src: '/logos/owasp.svg', label: 'OWASP ZAP' },
  { src: '/logos/kali.svg', label: 'Kali Linux' },
]

function TechStackList() {
  return (
    <div>
      <div className="space-y-5">
        {techStack.map((t) => (
          <div key={t.name}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-space-text">{t.name}</span>
              <span className="text-space-muted">{t.level}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-space-border/60">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${t.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-accent-dim to-accent-soft"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-10 overflow-hidden border-t border-space-border/60 pt-8">
        <div className="pointer-events-none absolute left-0 top-8 z-10 h-16 w-24 bg-gradient-to-r from-space-void to-transparent" />
        <div className="pointer-events-none absolute right-0 top-8 z-10 h-16 w-24 bg-gradient-to-l from-space-void to-transparent" />
        <motion.div
          className="flex w-max items-center gap-6"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        >
          {[...toolLogos, ...toolLogos].map((logo, i) => (
            <div
              key={`${logo.label}-${i}`}
              className="group flex shrink-0 items-center gap-3"
              title={logo.label}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-space-border bg-space-panel/70 p-2 transition-all group-hover:border-accent-soft/60 group-hover:shadow-glow-sm">
                <img
                  src={logo.src}
                  alt={logo.label}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="whitespace-nowrap text-xs text-space-muted group-hover:text-space-text">
                {logo.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [tab, setTab] = useState('projects')

  return (
    <section id="portfolio" className="relative mx-auto max-w-5xl px-6 py-28 sm:py-32">
      <ThreatGlobe size={400} className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <div className="relative z-10">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mb-12 text-center"
      >
        <h2 className="font-display text-3xl font-bold text-space-text sm:text-4xl">Portfolio</h2>
        <p className="mx-auto mt-3 max-w-xl text-space-muted">
          A collection of  my projects, my certificates, and tools that I use every day.
        </p>
      </motion.div>

      <div className="mb-10 flex justify-center">
        <div className="inline-flex items-center gap-1 rounded-full border border-space-border bg-space-panel/60 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.id ? 'text-space-void' : 'text-space-muted hover:text-space-text'
              }`}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="portfolio-tab-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-accent shadow-glow-sm"
                />
              )}
              <t.icon size={15} className="relative z-10" />
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {tab === 'projects' && <ProjectsGrid />}
          {tab === 'certificates' && <CertificatesList />}
          {tab === 'stack' && <TechStackList />}
        </motion.div>
      </AnimatePresence>
      </div>
    </section>
  )
}
