import { Suspense, lazy } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'

const BelowFold = lazy(async () => {
  const [about, skills, projects, experience, contact, footer] = await Promise.all([
    import('./components/About'),
    import('./components/Skills'),
    import('./components/Projects'),
    import('./components/Experience'),
    import('./components/Contact'),
    import('./components/Footer'),
  ])

  const About = about.default
  const Skills = skills.default
  const Projects = projects.default
  const Experience = experience.default
  const Contact = contact.default
  const Footer = footer.default

  return {
    default: function BelowFoldContent() {
      return (
        <>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
          <Footer />
        </>
      )
    },
  }
})

export default function App() {
  return (
    <div className="relative min-h-screen bg-void">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[0.8rem] focus:font-medium focus:text-void"
      >
        Skip to content
      </a>

      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(20,32,58,0.55),transparent_60%)]" />
        <div className="absolute bottom-0 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(61,139,255,0.06),transparent_70%)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22140%22 height=%22140%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22/></filter><rect width=%22140%22 height=%22140%22 filter=%22url(%23n)%22/></svg>')]" />
      </div>

      <Nav />

      <main id="main" className="relative z-10">
        <Hero />
        <Suspense fallback={<div aria-hidden className="min-h-[40vh]" />}>
          <BelowFold />
        </Suspense>
      </main>
    </div>
  )
}
