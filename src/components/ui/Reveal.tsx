import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  id,
}: {
  eyebrow: string
  title: string
  accent?: string
  description?: string
  align?: 'left' | 'center'
  id?: string
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}>
      <Reveal>
        <div
          className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-electric/70" aria-hidden />
          <span className="eyebrow">{eyebrow}</span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-electric/70" aria-hidden />
        </div>
      </Reveal>
      <Reveal delay={0.07}>
        <h2
          id={id}
          className="display mt-5 text-[clamp(2rem,4.4vw,3.35rem)] text-white"
        >
          {title}{' '}
          {accent ? <span className="text-grad-accent">{accent}</span> : null}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.14}>
          <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-mist md:text-[1.02rem]">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
