import { projects, type Project } from '../data/profile'
import { Reveal, SectionHeading } from './ui/Reveal'
import { ArrowUpRight, Github } from './Icons'
import RecallVisual from './project/RecallVisual'
import ArcadeVisual from './project/ArcadeVisual'
import ChartVisual from './project/ChartVisual'

const accentMap = {
  blue: {
    glow: 'from-electric/25 via-cyan/10',
    text: 'text-electric',
    dot: 'bg-electric',
    border: 'group-hover:border-electric/25',
  },
  cyan: {
    glow: 'from-cyan/25 via-electric/10',
    text: 'text-cyan',
    dot: 'bg-cyan',
    border: 'group-hover:border-cyan/25',
  },
  violet: {
    glow: 'from-violet/25 via-electric/10',
    text: 'text-[#b6a3ff]',
    dot: 'bg-violet',
    border: 'group-hover:border-violet/30',
  },
} as const

function visualFor(slug: Project['slug']) {
  if (slug === 'recallai') return <RecallVisual />
  if (slug === 'space-invaders') return <ArcadeVisual />
  return <ChartVisual />
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-2.5">
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer noopener"
          className={
            link.primary
              ? 'group/btn inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.82rem] font-medium text-void transition-transform duration-300 hover:scale-[1.03]'
              : 'group/btn inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-4 py-2.5 text-[0.82rem] text-mist transition-all duration-300 hover:border-white/30 hover:text-white'
          }
        >
          {link.href.includes('github.com') ? (
            <Github className="h-3.5 w-3.5" />
          ) : null}
          {link.label}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </a>
      ))}
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const accent = accentMap[project.accent]
  const reversed = index % 2 === 1

  return (
    <Reveal delay={0.05}>
      <article
        className={`group relative overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.012] transition-colors duration-500 ${accent.border}`}
      >
        <div
          aria-hidden
          className={`pointer-events-none absolute -top-24 left-1/4 h-56 w-[28rem] rounded-full bg-gradient-to-b ${accent.glow} to-transparent opacity-40 blur-3xl transition-opacity duration-700 group-hover:opacity-70`}
        />

        <div className="relative grid lg:grid-cols-12">
          <div
            className={`relative overflow-hidden border-white/[0.06] lg:col-span-7 ${
              reversed
                ? 'lg:order-2 lg:border-l'
                : 'border-b lg:border-b-0 lg:border-r'
            }`}
          >
            <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 backdrop-blur">
              <span className={`h-1 w-1 rounded-full ${accent.dot}`} />
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-white/60">
                {project.shortTitle}
              </span>
            </div>
            <div className="aspect-[4/3] h-full w-full sm:aspect-[16/11] lg:aspect-auto lg:min-h-[26rem]">
              {visualFor(project.slug)}
            </div>
          </div>

          <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className={`font-mono text-[0.66rem] tracking-[0.2em] ${accent.text}`}>
                {project.index}
              </span>
              <span className="h-px flex-1 bg-white/[0.09]" />
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-mute">
                {project.slug === 'stock' ? 'Machine learning' : project.slug === 'space-invaders' ? 'Game systems' : 'Applied AI'}
              </span>
            </div>

            <h3 className="display mt-4 text-[1.32rem] leading-snug text-white sm:text-[1.5rem]">
              {project.title}
            </h3>
            <p className={`mt-1.5 text-[0.78rem] ${accent.text}`}>{project.tagline}</p>

            <p className="mt-4 text-[0.9rem] leading-relaxed text-mist">{project.description}</p>

            <ul className="mt-5 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.78rem] text-mist/90">
                  <span className={`mt-[0.42rem] h-1 w-1 shrink-0 rounded-full ${accent.dot} opacity-70`} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-white/65"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section relative" aria-labelledby="projects-title">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="shell">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="projects-title"
            eyebrow="03 — Selected work"
            title="Systems that run,"
            accent="not just notebooks."
            description="Three end-to-end builds: an AI document intelligence platform, a complete arcade game loop, and a comparative machine learning pipeline."
          />
          <Reveal delay={0.2}>
            <a
              href="https://github.com/Vishnuvardhan4238"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-4 py-2.5 text-[0.8rem] text-mist transition-all duration-300 hover:border-white/30 hover:text-white"
            >
              <Github className="h-4 w-4" />
              All repositories
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 space-y-7">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
