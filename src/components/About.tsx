import { motion, useReducedMotion } from 'framer-motion'
import { aboutParagraphs, education, focusAreas, profile } from '../data/profile'
import { Reveal, SectionHeading } from './ui/Reveal'
import { GradCap, Pin, Spark } from './Icons'

const facts = [
  { label: 'Currently', value: 'B.Tech CSE (AI & ML), 2023–2027' },
  { label: 'CGPA', value: '8.4 / 10' },
  { label: 'Based in', value: 'Guntur, Andhra Pradesh' },
  { label: 'Focus', value: 'Applied AI · Retrieval · Backend' },
]

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="section relative" aria-labelledby="about-title">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="shell">
        <SectionHeading
          id="about-title"
          eyebrow="01 — About"
          title="Engineering with intent,"
          accent="not just curiosity."
          description="A student engineer who ships: from retrieval pipelines and REST APIs to the interface a recruiter or user actually touches."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="space-y-5">
              {aboutParagraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
                  <p className="text-[1rem] leading-[1.85] text-mist">
                    {index === 0 ? (
                      <>
                        I am a Computer Science Engineering student specializing in{' '}
                        <span className="text-white">Artificial Intelligence and Machine Learning</span>,
                        interested in building practical AI applications and intelligent software
                        systems.
                      </>
                    ) : (
                      paragraph
                    )}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3.5 py-1.5 text-[0.76rem] text-mist"
                  >
                    <span className="h-1 w-1 rounded-full bg-cyan" />
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05]">
                {facts.map((fact) => (
                  <div key={fact.label} className="bg-charcoal/90 px-4 py-4">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-mute">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 text-[0.86rem] leading-snug text-white">{fact.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(60%_60%_at_70%_20%,rgba(61,139,255,0.16),transparent_70%)] blur-xl"
                />

                <div className="haircard relative overflow-hidden p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="eyebrow">Profile</p>
                      <p className="mt-2 font-display text-lg text-white">{profile.name}</p>
                      <p className="mt-1 text-[0.8rem] text-mute">
                        AI &amp; ML Engineering Student
                      </p>
                    </div>
                    <div className="relative grid h-12 w-12 place-items-center">
                      <span
                        aria-hidden
                        className={`absolute inset-0 rounded-full border border-electric/30 ${
                          reduce ? '' : 'anim-spin-slow'
                        }`}
                        style={{ borderStyle: 'dashed' }}
                      />
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-cyan/25 to-violet/25 text-[0.7rem] font-semibold text-white">
                        DV
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                      <GradCap className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                      <div>
                        <p className="text-[0.82rem] text-white">{education.degree}</p>
                        <p className="mt-0.5 text-[0.74rem] text-mute">
                          {education.specialization}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                      <Spark className="mt-0.5 h-4 w-4 shrink-0 text-violet" />
                      <div>
                        <p className="text-[0.82rem] text-white">Currently building</p>
                        <p className="mt-0.5 text-[0.74rem] text-mute">
                          Retrieval-augmented AI products with FastAPI, PostgreSQL and React.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                      <Pin className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                      <div>
                        <p className="text-[0.82rem] text-white">{education.institution}</p>
                        <p className="mt-0.5 text-[0.74rem] text-mute">
                          Guntur, Andhra Pradesh · 2023–2027
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-mute">
                      Status
                    </span>
                    <span className="inline-flex items-center gap-2 text-[0.76rem] text-white">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </span>
                      Seeking internships
                    </span>
                  </div>
                </div>

                <motion.div
                  aria-hidden
                  animate={reduce ? undefined : { y: [0, -9, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-white/[0.09] bg-panel/90 px-4 py-3 backdrop-blur-md sm:block"
                >
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-mute">
                    Stack
                  </p>
                  <p className="mt-1 text-[0.78rem] text-white">Python · FastAPI · React</p>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
