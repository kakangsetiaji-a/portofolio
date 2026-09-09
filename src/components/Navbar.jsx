import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contanct' },
]

export default function Navbar() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleClick = (e, id) => {
    e.preventDefault()
    window.dispatchEvent(new Event('section-transition'))
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 150)
  }

  return (
    <nav className="fixed inset-x-0 top-5 z-50 flex justify-center px-4">
      <motion.ul
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-1 rounded-full border border-space-border/80 bg-space-panel/70 px-2 py-2 shadow-glow backdrop-blur-md"
      >
        {links.map((link) => (
          <li key={link.id} className="relative">
            <a
              href={`#${link.id}`}
              onClick={(e) => handleClick(e, link.id)}
              className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === link.id ? 'text-space-void' : 'text-space-muted hover:text-space-text'
              }`}
            >
              {link.label}
            </a>
            {active === link.id && (
              <motion.span
                layoutId="nav-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-accent shadow-glow-sm"
              />
            )}
          </li>
        ))}
      </motion.ul>
    </nav>
  )
}
