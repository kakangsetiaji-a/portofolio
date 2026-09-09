import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, ShieldCheck, Code2 } from 'lucide-react'
import ThreatGlobe from './ThreatGlobe'

const INTRO_MS = 5000


const randIP = () => `${(Math.random()*223+1)|0}.${(Math.random()*255)|0}.${(Math.random()*255)|0}.${(Math.random()*255)|0}`
const randHex = () => '0x' + Array.from({length:8},()=>'0123456789abcdef'[(Math.random()*16)|0]).join('')
const randPort = () => [21,22,25,53,80,110,135,139,443,445,993,995,1433,1521,3306,3389,5432,5900,8080,8443][(Math.random()*20)|0]
const randMAC = () => Array.from({length:6},()=>('0'+((Math.random()*256)|0).toString(16)).slice(-2)).join(':')

const CODE_LINES = [
  () => `[${Date.now().toString(36).toUpperCase()}] Nmap scan report for ${randIP()}`,
  () => `PORT     STATE  SERVICE  VERSION`,
  () => `${randPort()}/tcp   open   ssh      OpenSSH 8.9p1`,
  () => `${randPort()}/tcp   open   http     Apache/2.4.54`,
  () => `${randPort()}/tcp   open   mysql    MySQL 8.0.30`,
  () => `${randPort()}/tcp   filtered https`,
  () => `MAC Address: ${randMAC()} (Cisco)`,
  () => `[$] Exploiting target ${randIP()}...`,
  () => `[*] Payload: reverse_tcp LPORT=${randPort()} LHOST=${randIP()}`,
  () => `[+] Session 1 opened (${randIP()}:${randPort()} -> ${randIP()}:${randPort()})`,
  () => `meterpreter > sysinfo`,
  () => `Computer    : DESKTOP-${Math.random().toString(36).slice(2,8).toUpperCase()}`,
  () => `OS          : Windows 10 (10.0.19044)`,
  () => `Architecture: x64`,
  () => `meterpreter > hashdump`,
  () => `Administrator:500:aad3b435b51404eeaad3b435b51404ee:f6d79629b268c237c7ed5f6235c7f7f6:::`,
  () => `[*] Bruteforcing SSH credentials...`,
  () => `[+] Found: admin:admin123 (${randIP()}:${randPort()})`,
  () => `sqlmap -u "http://${randIP()}/page?id=1" --dbs`,
  () => `[!] blind injection found in parameter 'id'`,
  () => `[*] fetching database names...`,
  () => `[+] available databases [3]:`,
  () => `    [*] information_schema`,
  () => `    [*] wordpress_db`,
  () => `    [*] mysql`,
  () => `sqlmap> SELECT username,password FROM users--`,
  () => `[+] admin $2y$10$abc... (bcrypt hash)`,
  () => `hydra -l root -P /usr/share/wordlists/rockyou.txt ${randIP()} ssh`,
  () => `[STATUS] 128 tries in 00:05, 42.17 req/min`,
  () => `[22][ssh] host: ${randIP()}   login: root   password: toor`,
  () => `nmap -sV -sC -p- --min-rate=5000 ${randIP()}`,
  () => `Starting Nmap 7.93 ( https://nmap.org )`,
  () => `Discovered open port ${randPort()}/tcp on ${randIP()}`,
  () => `Discovered open port ${randPort()}/tcp on ${randIP()}`,
  () => `msf6 exploit(multi/handler) > set PAYLOAD java/meterpreter/reverse_tcp`,
  () => `msf6 > exploit`,
  () => `[*] Started reverse TCP handler on ${randIP()}:${randPort()}`,
  () => `[*] Sending stage (58851 bytes) to ${randIP()}`,
  () => `[+] Command shell session 2 opened`,
  () => `root@${randIP()}:~# cat /etc/shadow`,
  () => `root:$6$rounds=656000$...:18943:0:99999:7:::`,
  () => `nikto -h http://${randIP()}/`,
  () => `[+] OSVDB-3092: /admin/ : Admin directory found`,
  () => `[+] OSVDB-3268: /icons/ : Directory indexing found`,
  () => `wfuzz -c -z file,wordlist.txt http://${randIP()}/FUZZ`,
  () => `200      12l     23w    340c http://${randIP()}/admin`,
  () => `200       5l      8w    120c http://${randIP()}/login`,
  () => `tcpdump -i eth0 -w capture.pcap`,
  () => `[*] Sniffing on eth0... (${randPort()} bytes captured)`,
  () => `wireshark: TCP retransmission ${randIP()} -> ${randIP()}`,
  () => `john --wordlist=rockyou.txt hashes.txt`,
  () => `Loaded 42 password hashes with 42 different salts`,
  () => `python3 exploit.py --target ${randIP()} --port ${randPort()}`,
  () => `[*] Connecting to target...`,
  () => `[*] Sending exploit payload (${randHex()})...`,
  () => `[+] Shell received on ${randIP()}:${randPort()}`,
  () => `curl -s http://${randIP()}/api/v1/health | jq .`,
  () => `{"status":"vulnerable","version":"2.3.1","cve":"CVE-2023-${(Math.random()*9999)|0}"}`,
  () => `dig @${randIP()} ${Math.random().toString(36).slice(2)}.com AXFR`,
  () => `gobuster dir -u http://${randIP()}/ -w common.txt`,
  () => `/robots              (Status: 200) [Size: 182]`,
  () => `/backup              (Status: 301) [Size: 178]`,
  () => `/config              (Status: 403) [Size: 277]`,
  () => `theHarvester -d ${Math.random().toString(36).slice(2)}.com -b google`,
  () => `[*] IPs found: 7`,
  () => `---${randIP()}`,
  () => `---${randIP()}`,
  () => `[*] Emails found: 12`,
]

function CinematicCanvas({ doneRef }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let ctx
    try {
      ctx = canvas.getContext('2d')
    } catch (e) {
      return
    }
    let w = 0
    let h = 0
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const lineH = 18
    const streams = []

    const initStreams = () => {
      streams.length = 0
      const leftW = w * 0.32
      const rightW = w * 0.32
      const numLeft = Math.max(1, Math.floor(leftW / 420))
      const numRight = Math.max(1, Math.floor(rightW / 420))

      for (let s = 0; s < numLeft; s++) {
        const segW = leftW / numLeft
        const lines = []
        const count = Math.ceil(h / lineH) + 30
        for (let i = 0; i < count; i++) {
          lines.push(CODE_LINES[(Math.random() * CODE_LINES.length) | 0]())
        }
        streams.push({
          x: s * segW + 12,
          segW,
          lines,
          y: Math.random() * h,
          speed: 40 + Math.random() * 60,
          lineH,
        })
      }

      for (let s = 0; s < numRight; s++) {
        const segW = rightW / numRight
        const lines = []
        const count = Math.ceil(h / lineH) + 30
        for (let i = 0; i < count; i++) {
          lines.push(CODE_LINES[(Math.random() * CODE_LINES.length) | 0]())
        }
        streams.push({
          x: w - rightW + s * segW + 12,
          segW,
          lines,
          y: Math.random() * h,
          speed: 40 + Math.random() * 60,
          lineH,
        })
      }
    }

    const resize = () => {
      w = canvas.clientWidth || window.innerWidth
      h = canvas.clientHeight || window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initStreams()
    }
    resize()
    window.addEventListener('resize', resize)

    const start = performance.now()
    const T0 = INTRO_MS

    const render = (now) => {
      if (w === 0 || h === 0) {
        raf = requestAnimationFrame(render)
        return
      }
      const dt = 1 / 60
      const progress = Math.min((now - start) / T0, 1)
      const fadeIn = Math.min(1, (now - start) / 600)
      const fadeOut = Math.min(1, Math.max(0, (now - T0) / 700))
      const alpha = fadeIn * (1 - fadeOut)

      ctx.fillStyle = 'rgba(5,6,10,0.22)'
      ctx.fillRect(0, 0, w, h)

      ctx.font = '13px monospace'

      for (const st of streams) {
        st.y += st.speed * dt

        if (st.y > 0) {
          st.lines.unshift(CODE_LINES[(Math.random() * CODE_LINES.length) | 0]())
          st.y -= st.lineH
        }

        const maxVisible = Math.ceil(h / st.lineH) + 10
        if (st.lines.length > maxVisible) st.lines.length = maxVisible

        for (let i = 0; i < st.lines.length; i++) {
          const py = st.y + i * st.lineH
          if (py < -lineH || py > h + lineH) continue

          const line = st.lines[i]
          const distFromCenter = Math.abs(py - h / 2) / (h / 2)
          const lineAlpha = Math.max(0.08, 1 - distFromCenter * 0.7) * alpha

          const isPrompt = line.startsWith('[') || line.startsWith('msf6') || line.startsWith('root@') || line.includes('meterpreter')
          const isFound = line.startsWith('[+]') || line.includes('login:') || line.includes('password:')
          const isError = line.startsWith('[!]') || line.includes('ERROR') || line.includes('FAILED')

          if (isFound) {
            ctx.fillStyle = `rgba(0,255,120,${lineAlpha})`
          } else if (isError) {
            ctx.fillStyle = `rgba(255,80,80,${lineAlpha * 0.8})`
          } else if (isPrompt) {
            ctx.fillStyle = `rgba(180,255,200,${lineAlpha})`
          } else {
            ctx.fillStyle = `rgba(0,200,80,${lineAlpha * 0.65})`
          }

          ctx.fillText(line, st.x, py)
        }
      }

      const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.5)
      grad.addColorStop(0, 'rgba(5,6,10,0.6)')
      grad.addColorStop(0.25, 'rgba(5,6,10,0.5)')
      grad.addColorStop(0.5, 'rgba(5,6,10,0.05)')
      grad.addColorStop(1, 'rgba(5,6,10,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      if (progress < 1) {
        raf = requestAnimationFrame(render)
      } else if (doneRef && doneRef.current) {
        doneRef.current()
      }
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 h-full w-full"
      style={{ width: '100%', height: '100%' }}
    />
  )
}

export default function CinematicIntro() {
  const [playing, setPlaying] = useState(true)
  const doneRef = useRef(null)

    // Safety net: force-close the intro no matter what
    useEffect(() => {
      const timer = setTimeout(() => setPlaying(false), INTRO_MS + 1500)
      return () => clearTimeout(timer)
    }, [])

  doneRef.current = () => {
    if (playing) setPlaying(false)
  }

  return (
    <AnimatePresence>
      {playing && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[60] overflow-hidden bg-space-void glitch-screen"
        >
          <CinematicCanvas doneRef={doneRef} />

          <ThreatGlobe size={340} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

          {/* Scanline overlay */}
          <div className="scanline-overlay absolute inset-0 z-[1]" />

          {/* Moving scanline bar */}
          <div className="scanline-bar absolute inset-0 z-[2]" />

          {/* Noise grain */}
          <div className="noise-layer absolute inset-0 z-[3]" />

          {/* Error red flash */}
          <div className="error-overlay absolute inset-0 z-[4]" />

          {/* Glitch horizontal bars */}
          <div className="glitch-bar-line z-[5]" />
          <div className="glitch-bar-line z-[5]" style={{ animationDelay: '1.3s' }} />
          <div className="glitch-bar-line z-[5]" style={{ animationDelay: '2.7s' }} />

          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-8 px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-6">
                <Lock size={40} className="text-accent-soft/80 rgb-text" strokeWidth={1.5} />
                <ShieldCheck size={40} className="text-accent/80 rgb-text" strokeWidth={1.5} />
                <Code2 size={40} className="text-emerald-400/80 rgb-text" strokeWidth={1.5} />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-balance text-center text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl"
            >
              <span className="bg-gradient-to-r from-space-text via-accent-soft to-accent bg-clip-text text-transparent">
                Welcome to My Portfolio
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="animate-pulse font-mono text-xs tracking-[0.3em] text-space-muted sm:text-sm"
            >
              <span className="rgb-text">⚠ SYSTEM BREACH DETECTED ⚠</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0.5, 1] }}
              transition={{ duration: 1, delay: 2.2 }}
              className="font-mono text-[10px] tracking-[0.2em] text-red-400/70 sm:text-xs"
            >
              &gt; Bypassing firewall... OK
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0.3, 1] }}
              transition={{ duration: 1, delay: 2.8 }}
              className="font-mono text-[10px] tracking-[0.2em] text-emerald-400/70 sm:text-xs"
            >
              &gt; Injecting payload... DONE
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0.6, 1] }}
              transition={{ duration: 1, delay: 3.4 }}
              className="font-mono text-[10px] tracking-[0.2em] text-accent-soft/70 sm:text-xs"
            >
              &gt; Access granted. Welcome, hacker.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
