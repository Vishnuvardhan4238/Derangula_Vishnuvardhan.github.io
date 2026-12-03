import { skillGroups } from '../data/profile'
import { Reveal, SectionHeading } from './ui/Reveal'
import { skillIcons } from './Icons'

export default function Skills() {
  return (
    <section id="skills" className="section relative" aria-labelledby="skills-title">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.1),transparent_65%)] blur-2xl" />
        <div className="absolute right-[6%] bottom-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(61,139,255,0.1),transparent_65%)] blur-2xl" />
      </div>

      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="skills-title"
            eyebrow="02 — Technical skills"
            title="A toolkit for"
            accent="building the whole system."
            description="From models and retrieval to the API, the database and the interface — every layer handled with intention."
          />
          <Reveal delay={0.2}>
            <p className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.18em] text-mute md:text-right">
              7 disciplines
              <br />
              30+ technologies
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon]
            const wide = index === 1
            return (
              <Reveal
                key={group.title}
                delay={index * 0.05}
                className={wide ? 'lg:col-span-2' : undefined}
              >
                <article className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_20px_60px_-30px_rgba(61,139,255,0.55)]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(61,139,255,0.22),transparent_65%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-cyan transition-colors duration-500 group-hover:border-cyan/30 group-hover:text-white">
                        <Icon className="h-[1.15rem] w-[1.15rem]" />
                      </span>
                      <div>
                        <h3 className="font-display text-[0.98rem] font-medium text-white">
                          {group.title}
                        </h3>
                        <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-mute">
                          {String(group.items.length).padStart(2, '0')} skills
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[0.6rem] text-white/20">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-white/[0.06] bg-void/40 px-2.5 py-1.5 text-[0.74rem] leading-none text-mist transition-all duration-300 group-hover:border-white/[0.12] group-hover:text-white/90"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <span
                    aria-hidden
                    className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
