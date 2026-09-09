import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Instagram, Send, Check } from 'lucide-react'
import { socials } from '../data'
import ThreatGlobe from './ThreatGlobe'

const contactSocials = socials.map((s) =>
  s.label === 'TikTok' ? { label: 'LinkedIn', href: 'https://www.linkedin.com/' } : s
)

const iconMap = { GitHub: Github, LinkedIn: Linkedin, Instagram: Instagram, Telegram: Send }

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSent(true)
  }

  return (
    <section id="contact" className="relative mx-auto max-w-4xl px-6 py-28 sm:py-32">
      <ThreatGlobe size={380} className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 opacity-15" />
      <div className="relative z-10">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mb-14 text-center"
      >
        <h2 className="font-display text-3xl font-bold text-space-text sm:text-4xl">Kirim Pesan</h2>
        <p className="mx-auto mt-3 max-w-xl text-space-muted">
          Ada yang mau didiskusikan? langsung aja kirim pesan aja ya... see u !
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-10 md:grid-cols-[1fr_auto_1fr]"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm text-space-muted">
              Nama
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Nama kamu"
              className="w-full rounded-xl border border-space-border bg-space-panel/60 px-4 py-3 text-sm text-space-text placeholder:text-space-muted/60 transition-colors focus:border-accent-soft"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-space-muted">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="kamu@email.com"
              className="w-full rounded-xl border border-space-border bg-space-panel/60 px-4 py-3 text-sm text-space-text placeholder:text-space-muted/60 transition-colors focus:border-accent-soft"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm text-space-muted">
              Pesan
            </label>
            <textarea
              id="message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Ceritakan sedikit tentang mau di diskusikan..."
              className="w-full resize-none rounded-xl border border-space-border bg-space-panel/60 px-4 py-3 text-sm text-space-text placeholder:text-space-muted/60 transition-colors focus:border-accent-soft"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow-sm transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            {sent ? (
              <>
                <Check size={16} /> Pesan terkirim
              </>
            ) : (
              <>
                <Send size={16} /> Kirim pesan
              </>
            )}
          </button>
        </form>

        <div className="hidden w-px bg-space-border md:block" />

        <div className="flex flex-col justify-center gap-4">
          <p className="text-sm text-space-muted">Atau temukan saya di:</p>
          {contactSocials.map((s) => {
            const Icon = iconMap[s.label] ?? Instagram
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-space-border bg-space-panel/60 px-4 py-3 text-sm text-space-text transition-colors hover:border-accent-soft/60"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-dim text-accent-soft transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon size={16} />
                </span>
                {s.label}
              </a>
            )
          })}
        </div>
      </motion.div>

      <p className="mt-24 text-center text-xs text-space-muted">
        © {new Date().getFullYear()} — Dibuat dengan penuh dendam! .
      </p>
      </div>
    </section>
  )
}
