import { navLinks, profile } from '../data/profile'
import { ArrowDown, Github, Linkedin, Mail } from './Icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.07] pb-10 pt-14">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />

      <div className="shell">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03] font-display text-[0.82rem] font-semibold tracking-tight text-white">
                DV
              </span>
              <div>
                <p className="font-display text-[0.92rem] text-white">{profile.name}</p>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-mute">
                  AI &amp; ML Engineer
                </p>
              </div>
            </div>
            <p className="mt-5 text-[0.82rem] leading-relaxed text-mute">
              Building intelligent systems, retrieval pipelines and full-stack products that solve
              real problems.
            </p>
            <div className="mt-5 flex items-center gap-2">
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
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-mist transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-14">
            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-mute">
                Sections
              </p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById(link.id)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                      className="text-[0.82rem] text-mist transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-mute">
                Elsewhere
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all text-[0.82rem] text-mist transition-colors duration-300 hover:text-white"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="text-[0.82rem] text-mist transition-colors duration-300 hover:text-white"
                  >
                    {profile.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resume}
                    download="DERANGULA-VISHNUVARDHAN-Resume.pdf"
                    className="text-[0.82rem] text-mist transition-colors duration-300 hover:text-white"
                  >
                    Resume (PDF)
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[0.82rem] text-mist transition-colors duration-300 hover:text-white"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mute">
            © {year} {profile.name}
          </p>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-white/25">
            React · TypeScript · Three.js
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mute transition-colors duration-300 hover:text-white"
          >
            Back to top
            <ArrowDown className="h-3 w-3 rotate-180 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
