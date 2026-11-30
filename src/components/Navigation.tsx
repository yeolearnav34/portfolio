import { useEffect, useRef } from 'react'
import { sections } from '../data/portfolio.ts'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts'
import { MaybePlaceholder } from './text.tsx'
import { profile } from '../data/portfolio.ts'

type NavigationProps = {
  active: string
}

function CurrentPrefix({ active }: { active: boolean }) {
  if (!active) return null
  return <span className="visually-hidden">Current section: </span>
}

export function SideNav({ active }: NavigationProps) {
  return (
    <nav className="side-nav desktop-only" aria-label="Portfolio sections">
      <a className="brand" href="#top">
        <span className="brand-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="brand-name">
          <MaybePlaceholder>{profile.name}</MaybePlaceholder>
        </span>
      </a>
      <ul className="nav-list">
        {sections.map((section) => {
          const isActive = active === section.id
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <CurrentPrefix active={isActive} />
                <span className="nav-index" aria-hidden="true">
                  {section.index}
                </span>
                <span>{section.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
      <p className="nav-note">Bracketed text is waiting to be replaced.</p>
    </nav>
  )
}

export function MobileNav({ active }: NavigationProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const list = listRef.current
    if (!list || !active || list.clientWidth === 0) return
    const chip = list.querySelector<HTMLElement>(`[data-section="${active}"]`)
    if (!chip) return
    const next = chip.offsetLeft - list.clientWidth / 2 + chip.clientWidth / 2
    list.scrollTo({
      left: Math.max(0, next),
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [active, reduced])

  return (
    <div className="mobile-nav mobile-only">
      <div className="mobile-bar">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="brand-name">
            <MaybePlaceholder>{profile.name}</MaybePlaceholder>
          </span>
        </a>
      </div>
      <nav aria-label="Portfolio sections">
        <ul className="chip-list" ref={listRef}>
          {sections.map((section) => {
            const isActive = active === section.id
            const short = section.mobileLabel !== section.label
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  data-section={section.id}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <CurrentPrefix active={isActive} />
                  {short ? (
                    <>
                      <span aria-hidden="true">{section.mobileLabel}</span>
                      <span className="visually-hidden">{section.label}</span>
                    </>
                  ) : (
                    section.label
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
