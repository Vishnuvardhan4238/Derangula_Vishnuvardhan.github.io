import { certifications, education, experience } from '../data/profile'
import { Reveal, SectionHeading } from './ui/Reveal'
import { Badge, Cloud, GradCap, Pin } from './Icons'

export default function Experience() {
  return (
    <section id="experience" className="section relative" aria-labelledby="experience-title">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[10%] top-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(61,139,255,0.1),transparent_65%)] blur-2xl" />
      </div>

      <div className="shell">
        <SectionHeading
          id="experience-title"
          eyebrow="04 — Background"
          title="Experience,"
          accent="education & credentials."
          description="Cloud foundations, a CS degree focused on AI and machine learning, and coursework that backs the project work."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Experience */}
          <Reveal className="lg:col-span-7">
            <article className="haircard group relative h-full overflow-hidden p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-cyan">
                    <Cloud className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-mute">
                      Internship
                    </p>
                    <h3 className="mt-1 font-display text-[1.02rem] leading-snug text-white">
                      {experience.role}
                    </h3>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-mist">
                  {experience.period}
                </span>
              </div>

              <p className="mt-5 text-[0.88rem] text-white/85">{experience.org}</p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-[0.74rem] text-mute">
                <Pin className="h-3 w-3" />
                {experience.location}
              </p>

              <p className="mt-4 text-[0.9rem] leading-relaxed text-mist">
                {experience.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {experience.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-void/40 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-4">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-cyan/60" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-cyan" />
                </span>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-mute">
                  Cloud · Linux · DevOps · Deployment
                </span>
              </div>
            </article>
          </Reveal>

          {/* Education */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <article className="haircard relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#b6a3ff]">
                  <GradCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-mute">
                    Education
                  </p>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/50">
                    {education.period}
                  </p>
                </div>
              </div>

              <h3 className="mt-5 font-display text-[1.05rem] leading-snug text-white">
                {education.institution}
              </h3>
              <p className="mt-2 text-[0.88rem] text-white/85">{education.degree}</p>
              <p className="mt-1 text-[0.8rem] text-[#b6a3ff]/80">
                Specialization: {education.specialization}
              </p>

              <div className="mt-auto grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-5">
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-mute">
                    CGPA
                  </p>
                  <p className="mt-1 font-display text-xl text-white">{education.cgpa}</p>
                </div>
                <div>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-mute">
                    Location
                  </p>
                  <p className="mt-1 text-[0.82rem] leading-snug text-white">Guntur, AP</p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Certifications */}
        <div className="mt-14">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="eyebrow">Certifications</span>
              <span className="h-px flex-1 bg-white/[0.08]" />
              <span className="font-mono text-[0.6rem] text-mute">
                {String(certifications.length).padStart(2, '0')}
              </span>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert, index) => (
              <Reveal key={cert.title} delay={index * 0.05}>
                <div className="group flex h-full items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-400 hover:-translate-y-0.5 hover:border-white/[0.14] hover:bg-white/[0.045]">
                  <Badge className="mt-0.5 h-4 w-4 shrink-0 text-electric transition-colors duration-300 group-hover:text-cyan" />
                  <div>
                    <p className="text-[0.82rem] leading-snug text-white">{cert.title}</p>
                    <p className="mt-1 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-mute">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
