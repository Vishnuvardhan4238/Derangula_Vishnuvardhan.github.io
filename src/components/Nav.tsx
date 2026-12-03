import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { navLinks, profile } from '../data/profile'
import { Download, Mail } from './Icons'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['hero', ...navLinks.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.15, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan via-electric to-violet"
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.06] bg-void/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="shell flex h-16 items-center justify-between gap-4 md:h-20"
        >
          <button
            type="button"
            onClick={() => go('hero')}
            className="group flex items-center gap-3 text-left"
            aria-label="Back to top"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03]">
              <span className="font-display text-[0.82rem] font-semibold tracking-tight text-white">
                DV
              </span>
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan/20 to-violet/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-[0.86rem] font-medium tracking-tight text-white">
                {profile.name}
              </span>
              <span className="block font-mono text-[0.6rem] uppercase tracking-[0.22em] text-mute">
                AI · ML · Software
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={active === link.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[0.83rem] transition-colors duration-300 ${
                  active === link.id ? 'text-white' : 'text-mist hover:text-white'
                }`}
              >
                {link.label}
                {active === link.id ? (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                  />
                ) : null}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              download="DERANGULA-VISHNUVARDHAN-Resume.pdf"
              className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.8rem] text-mist transition-all duration-300 hover:border-electric/40 hover:text-white sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => go('contact')}
              className="group relative hidden overflow-hidden rounded-full bg-white px-4 py-2 text-[0.8rem] font-medium text-void transition-transform duration-300 hover:scale-[1.03] sm:inline-flex"
            >
              <span className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                Let&apos;s talk
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-[1.5px] w-full bg-white transition-all duration-300 ${
                    open ? 'top-1.5 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-[1.5px] w-full bg-white transition-all duration-200 ${
                    open ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-full bg-white transition-all duration-300 ${
                    open ? 'top-1.5 -rotate-45' : 'top-3'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              initial={reduce ? undefined : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.06] bg-void/95 backdrop-blur-xl md:hidden"
            >
              <div className="shell flex flex-col gap-1 py-4">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.id}
                    type="button"
                    onClick={() => go(link.id)}
                    initial={reduce ? undefined : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index + 0.05 }}
                    className="flex items-center justify-between border-b border-white/[0.05] py-3 text-left text-[0.95rem] text-mist last:border-0"
                  >
                    {link.label}
                    <span className="font-mono text-[0.65rem] text-mute">
                      0{index + 1}
                    </span>
                  </motion.button>
                ))}
                <a
                  href={profile.resume}
                  download="DERANGULA-VISHNUVARDHAN-Resume.pdf"
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-[0.85rem] text-white"
                >
                  <Download className="h-4 w-4" /> Download resume
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-[0.85rem] font-medium text-void"
                >
                  <Mail className="h-4 w-4" /> Email me
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  )
}
