import { lazy, Suspense, useState } from 'react'
import { About } from './components/About.tsx'
import { Contact } from './components/Contact.tsx'
import { Contributions } from './components/Contributions.tsx'
import { Education } from './components/Education.tsx'
import { Hero } from './components/Hero.tsx'
import { MobileNav, SideNav } from './components/Navigation.tsx'
import { Projects } from './components/Projects.tsx'
import { SceneBoundary } from './components/SceneBoundary.tsx'
import { Skills } from './components/Skills.tsx'
import { StaticDepth } from './components/StaticDepth.tsx'
import { useActiveSection } from './hooks/useActiveSection.ts'
import { useHashFocus } from './hooks/useHashFocus.ts'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.ts'
import { useScrollProgress } from './hooks/useScrollProgress.ts'

const BackgroundScene = lazy(() => import('./components/BackgroundScene.tsx'))

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export default function App() {
  const active = useActiveSection()
  const reduced = usePrefersReducedMotion()
  const [webgl] = useState(supportsWebGL)
  useScrollProgress()
  useHashFocus()

  const showScene = webgl && !reduced

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="progress" aria-hidden="true" />
      {showScene ? (
        <SceneBoundary fallback={<StaticDepth />}>
          <Suspense fallback={<StaticDepth />}>
            <BackgroundScene />
          </Suspense>
        </SceneBoundary>
      ) : (
        <StaticDepth />
      )}
      <SideNav active={active} />
      <MobileNav active={active} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Contributions />
        <Projects />
        <Education />
        <Contact />
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} Arnav Kishor Yeole</p>
        </footer>
      </main>
    </>
  )
}
