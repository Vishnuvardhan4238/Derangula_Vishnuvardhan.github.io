import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, Phone, Pin } from './Icons'
import { Reveal, SectionHeading } from './ui/Reveal'

function useCopyEmail() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const copy = useCallback(async () => {
    const done = () => {
      setCopied(true)
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
        done()
        return
      }
    } catch {
      // fall through to the legacy path
    }

    try {
      const field = document.createElement('textarea')
      field.value = profile.email
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      document.body.removeChild(field)
      done()
    } catch {
      setCopied(false)
    }
  }, [])

  return { copied, copy }
}

export default function Contact() {
  const { copied, copy } = useCopyEmail()
  const reduce = useReducedMotion()

  return (
    <section id="contact" className="section relative" aria-labelledby="contact-title">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[34rem] w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(61,139,255,0.14),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-0 right-[12%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12),transparent_65%)] blur-2xl" />
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(65%_55%_at_50%_45%,black,transparent)]" />
      </div>

      <div className="shell">
        <SectionHeading
          id="contact-title"
          eyebrow="05 — Contact"
          title="Let's Build Something"
          accent="Intelligent."
          description="I'm looking for AI, software engineering and SDE internships where I can keep shipping intelligent systems. If you have a role, a project or an idea worth building, my inbox is open."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {/* Email — primary card */}
          <Reveal className="sm:col-span-2">
            <div className="haircard relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(61,139,255,0.22),transparent_65%)] blur-2xl"
              />
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-mute">
                    Email — fastest way to reach me
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-3 block truncate font-display text-[clamp(1.15rem,3.4vw,1.8rem)] tracking-tight text-white transition-colors duration-300 hover:text-cyan"
                  >
                    {profile.email}
                  </a>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[0.76rem] text-mute">
                    <Pin className="h-3.5 w-3.5" />
                    {profile.location}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={copy}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-[0.82rem] text-white transition-all duration-300 hover:border-cyan/40 hover:bg-white/[0.07]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-cyan" />
                    ) : (
                      <Copy className="h-4 w-4 text-cyan" />
                    )}
                    {copied ? 'Copied' : 'Copy address'}
                  </button>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.82rem] font-medium text-void transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <Mail className="h-4 w-4" />
                    Write to me
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Phone */}
          <Reveal delay={0.05}>
            <a
              href={`tel:${profile.phoneHref}`}
              className="group flex h-full items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-white/[0.14] hover:bg-white/[0.045]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-cyan transition-colors duration-300 group-hover:text-white">
                <Phone className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[0.55rem] uppercase tracking-[0.2em] text-mute">
                  Phone
                </span>
                <span className="mt-1 block truncate text-[0.9rem] text-white">{profile.phone}</span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          </Reveal>

          {/* LinkedIn */}
          <Reveal delay={0.1}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex h-full items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-electric/30 hover:bg-white/[0.045]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-electric transition-colors duration-300 group-hover:text-white">
                <Linkedin className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[0.55rem] uppercase tracking-[0.2em] text-mute">
                  LinkedIn
                </span>
                <span className="mt-1 block truncate text-[0.9rem] text-white">
                  vishnuvardhan-derangula
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          </Reveal>

          {/* GitHub */}
          <Reveal delay={0.15}>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex h-full items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-[#b6a3ff]/30 hover:bg-white/[0.045]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#b6a3ff] transition-colors duration-300 group-hover:text-white">
                <Github className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[0.55rem] uppercase tracking-[0.2em] text-mute">
                  GitHub
                </span>
                <span className="mt-1 block truncate text-[0.9rem] text-white">
                  Vishnuvardhan4238
                </span>
              </span>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          </Reveal>

          {/* Availability */}
          <Reveal delay={0.2} className="sm:col-span-2">
            <div className="flex flex-col items-center gap-5 rounded-2xl border border-white/[0.07] bg-gradient-to-r from-electric/[0.08] via-transparent to-violet/[0.08] p-6 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
                </span>
                <p className="text-[0.88rem] leading-relaxed text-mist">
                  <span className="text-white">Available for internships</span> — AI / ML, SDE and
                  full-stack roles.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-4 py-2.5 text-[0.82rem] text-white transition-colors duration-300 hover:border-cyan/40 hover:bg-white/[0.05]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Contact me
                </a>
                <a
                  href={profile.resume}
                  download="DERANGULA-VISHNUVARDHAN-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-4 py-2.5 text-[0.82rem] text-white transition-colors duration-300 hover:border-cyan/40 hover:bg-white/[0.05]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {copied ? (
          <motion.div
            role="status"
            aria-live="polite"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="glass fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 shadow-[0_16px_50px_-20px_rgba(0,0,0,0.9)]"
          >
            <Check className="h-3.5 w-3.5 text-cyan" />
            <span className="text-[0.78rem] text-white">Email copied to clipboard</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
