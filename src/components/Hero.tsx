import { useRef, type PointerEvent } from 'react'
import { profile } from '../data/portfolio.ts'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts'
import { Prism } from './Prism.tsx'
import { MaybePlaceholder } from './text.tsx'

function KineticLine({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ')
  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span className={className} aria-hidden="true">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="word"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  )
}

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    stageRef.current?.style.setProperty('--tilt-y', (x * 18).toFixed(2))
    stageRef.current?.style.setProperty('--tilt-x', (y * -12).toFixed(2))
  }

  function resetTilt() {
    stageRef.current?.style.setProperty('--tilt-x', '0')
    stageRef.current?.style.setProperty('--tilt-y', '0')
  }

  return (
    <header className="hero" id="top" tabIndex={-1}>
      <div className="hero-copy">
        <p className="eyebrow">Personal portfolio</p>
        <h1>
          <KineticLine text={profile.name} />
        </h1>
        <div className="hero-rule" aria-hidden="true" />
        <p className="hero-role">
          <KineticLine text={profile.role} className="role-words" />
        </p>
        <p className="hero-line">
          <MaybePlaceholder>{profile.heroLine}</MaybePlaceholder>
        </p>
        <a className="hero-jump" href="#about">
          Go to About Me
        </a>
      </div>
      <div className="hero-visual">
        <div
          className="hero-stage"
          ref={stageRef}
          onPointerMove={tilt}
          onPointerLeave={resetTilt}
          aria-hidden="true"
        >
          <Prism />
        </div>
        <p className="caption">Abstract graphic. A portrait is not required.</p>
      </div>
    </header>
  )
}
