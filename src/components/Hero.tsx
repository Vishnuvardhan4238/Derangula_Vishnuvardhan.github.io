import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data/profile'
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail, Pin } from './Icons'

const HeroScene = lazy(() => import('./HeroScene'))

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

function OrbFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden>
      <div className="orb-shell anim-pulse-soft h-52 w-52 rounded-full sm:h-64 sm:w-64" />
      <div className="absolute h-[17rem] w-[17rem] rounded-full border border-white/[0.08] sm:h-[22rem] sm:w-[22rem]" />
      <div className="anim-spin-slow absolute h-[20rem] w-[20rem] rounded-full border border-dashed border-electric/20 sm:h-[26rem] sm:w-[26rem]" />
    </div>
  )
}

function RoleRotator() {
  const roles = profile.roles
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setIndex((value) => (value + 1) % roles.length), 2900)
    return () => window.clearInterval(id)
  }, [reduce, roles.length])

  return (
    <span className="relative inline-flex h-[1.5em] items-center overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[index]}
          initial={reduce ? false : { y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={reduce ? undefined : { y: '-110%', opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="whitespace-nowrap text-white"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(true)
  const [ready, setReady] = useState(false)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '120px',
      threshold: 0.01,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const idle = window.setTimeout(() => setReady(true), 250)
    return () => window.clearTimeout(idle)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24 pb-16 md:pt-28 md:pb-24"
    >
      {/* cinematic ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-18%] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(61,139,255,0.16),transparent_62%)] blur-2xl" />
        <div className="absolute right-[-12%] top-[18%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14),transparent_65%)] blur-2xl" />
        <div className="grid-lines absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(70%_60%_at_50%_35%,black,transparent)]" />
      </div>

      <div className="shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-7">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.035] py-1.5 pl-2 pr-3.5 backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-[0.63rem] uppercase tracking-[0.2em] text-mist">
              Open to AI / SDE internships
            </span>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.06, ease }}
            className="mt-6"
          >
            <span className="block font-display text-[clamp(0.86rem,1.6vw,1.05rem)] font-medium uppercase tracking-[0.36em] text-mute">
              {profile.firstName}
            </span>
            <span className="mt-2 block font-display text-[clamp(2.05rem,7.4vw,4.75rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-white">
              {profile.lastName}
            </span>
          </motion.h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease }}
            className="mt-5 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-mist sm:text-[0.74rem]"
          >
            <span className="text-electric">/</span>
            <RoleRotator />
          </motion.div>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease }}
            className="display mt-6 max-w-[36rem] text-[clamp(1.72rem,3.5vw,2.7rem)] leading-[1.08] text-white"
          >
            Building <span className="text-grad-accent">Intelligent Systems</span>
            <br className="hidden sm:block" /> That Solve Real Problems.
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease }}
            className="mt-5 max-w-[34rem] text-[0.95rem] leading-relaxed text-mist sm:text-[1rem]"
          >
            AI &amp; Machine Learning Engineering student building AI-powered applications,
            intelligent retrieval systems, machine learning projects, and full-stack products.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-5 py-3 text-[0.86rem] font-medium text-void transition-transform duration-300 hover:scale-[1.02]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-cyan/0 via-cyan/25 to-violet/0 transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Explore Projects</span>
              <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            <a
              href={profile.resume}
              download="DERANGULA-VISHNUVARDHAN-Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-5 py-3 text-[0.86rem] text-white backdrop-blur-sm transition-all duration-300 hover:border-cyan/40 hover:bg-white/[0.06]"
            >
              <Download className="h-4 w-4 text-cyan transition-transform duration-300 group-hover:translate-y-0.5" />
              View Resume
            </a>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-[0.86rem] text-mist transition-colors duration-300 hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </button>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.07] pt-5"
          >
            <span className="inline-flex items-center gap-1.5 text-[0.76rem] text-mute">
              <Pin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-mute">
              B.Tech CSE · AI &amp; ML · 2023–2027
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <span className="text-[0.76rem] text-mute">
              CGPA <span className="text-white">8.4/10</span>
            </span>
            <div className="ml-auto flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-mist transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-mist transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
          style={reduce ? undefined : { y: sceneY, opacity: sceneOpacity }}
          className="pointer-events-none absolute inset-0 -z-0 opacity-40 sm:opacity-50 lg:relative lg:inset-auto lg:col-span-5 lg:opacity-100"
        >
          <div className="relative mx-auto h-full min-h-[22rem] w-full max-w-[30rem] lg:h-[34rem] lg:max-w-none">
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(61,139,255,0.22),transparent_62%)] blur-3xl"
            />
            <div className="relative h-full w-full">
              {ready ? (
                <SceneBoundary fallback={<OrbFallback />}>
                  <Suspense fallback={<OrbFallback />}>
                    <HeroScene animate={inView && !reduce} />
                  </Suspense>
                </SceneBoundary>
              ) : (
                <OrbFallback />
              )}
            </div>

            <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/[0.08] bg-void/60 px-3 py-1.5 backdrop-blur md:flex">
              <span className="h-1 w-1 rounded-full bg-cyan" />
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-mute">
                RAG · Embeddings · Vector search
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-mute transition-colors group-hover:text-white">
          Scroll
        </span>
        <span className="relative block h-9 w-px overflow-hidden bg-white/15">
          <motion.span
            animate={reduce ? undefined : { y: ['-100%', '220%'] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 block h-4 bg-gradient-to-b from-transparent via-cyan to-transparent"
          />
        </span>
        <ArrowDown className="h-3 w-3 text-mute transition-colors group-hover:text-white" />
      </motion.button>
    </section>
  )
}
