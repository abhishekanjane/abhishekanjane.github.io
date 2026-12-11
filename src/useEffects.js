import { useEffect, useState } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])
  return [theme, () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))]
}

export function useTyping(text, speed = 45) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (reduced()) return setOut(text)
    let i = 0
    const id = setInterval(() => { setOut(text.slice(0, ++i)); if (i >= text.length) clearInterval(id) }, speed)
    return () => clearInterval(id)
  }, [text, speed])
  return out
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(-1)
  useEffect(() => {
    const bar = document.getElementById('bar')
    const onScroll = () => {
      const h = document.body.scrollHeight - innerHeight
      if (bar) bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%'
      let k = -1
      ids.forEach((id, j) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 160) k = j })
      setActive(k)
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}

// Cursor spotlight, card glow + tilt, magnetic buttons, scroll reveal
export function useInteractions() {
  useEffect(() => {
    const rm = reduced(), R = document.documentElement, offs = []
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); offs.push(() => el.removeEventListener(ev, fn)) }

    on(window, 'pointermove', e => { R.style.setProperty('--mx', e.clientX + 'px'); R.style.setProperty('--my', e.clientY + 'px') })

    document.querySelectorAll('.card').forEach(c => {
      on(c, 'pointermove', e => {
        const b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top
        c.style.setProperty('--x', x + 'px'); c.style.setProperty('--y', y + 'px')
        if (!rm && b.width < 700) c.style.transform = `perspective(900px) rotateX(${(0.5 - y / b.height) * 6}deg) rotateY(${(x / b.width - 0.5) * 6}deg)`
      })
      on(c, 'pointerleave', () => { c.style.transform = '' })
    })

    if (!rm) document.querySelectorAll('.pill,.gh').forEach(m => {
      on(m, 'pointermove', e => {
        const b = m.getBoundingClientRect()
        m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.2}px,${(e.clientY - b.top - b.height / 2) * 0.3}px)`
      })
      on(m, 'pointerleave', () => { m.style.transform = '' })
    })

    let io
    if (!rm && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } }), { threshold: 0.1 })
      document.querySelectorAll('.hd,.sub,.stats .card,.proj,.gl,.tags,.xp,.ct>*').forEach((el, j) => {
        el.classList.add('rv'); el.style.transitionDelay = (j % 5) * 70 + 'ms'; io.observe(el)
      })
    }
    return () => { offs.forEach(f => f()); io && io.disconnect() }
  }, [])
}

// Drifting constellation: soft particles that link up near each other and the cursor
export function useStarfield() {
  useEffect(() => {
    const c = document.getElementById('stars'); if (!c) return
    const ctx = c.getContext('2d'), rm = reduced()
    let w, h, raf, mouse = { x: -999, y: -999 }
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const resize = () => { w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px' }
    resize()
    const N = Math.min(70, Math.floor(innerWidth / 22))
    const pts = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.25 * dpr, vy: (Math.random() - 0.5) * 0.25 * dpr, r: (Math.random() * 1.4 + 0.4) * dpr }))
    const move = e => { mouse = { x: e.clientX * dpr, y: e.clientY * dpr } }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const light = document.documentElement.dataset.theme === 'light'
      const col = light ? '80,70,200' : '160,150,255', link = 130 * dpr
      for (const p of pts) {
        if (!rm) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1 }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = `rgba(${col},.55)`; ctx.fill()
      }
      for (let i = 0; i < N; i++) {
        const a = pts[i]
        for (let j = i + 1; j < N; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < link) { ctx.strokeStyle = `rgba(${col},${0.12 * (1 - d / link)})`; ctx.lineWidth = dpr * 0.6; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke() }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (dm < link * 1.6) { ctx.strokeStyle = `rgba(${col},${0.35 * (1 - dm / (link * 1.6))})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke() }
      }
      if (!rm) raf = requestAnimationFrame(draw)
    }
    draw()
    addEventListener('resize', resize); addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move) }
  }, [])
}
