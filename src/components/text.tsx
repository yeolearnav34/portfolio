import type { ReactNode } from 'react'
import { isPlaceholderHref, isPlaceholderText } from '../data/portfolio.ts'

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="placeholder">
      <span className="visually-hidden">Placeholder: </span>
      {children}
    </span>
  )
}

export function PlaceholderBadge() {
  return (
    <span className="badge" aria-hidden="true">
      Placeholder
    </span>
  )
}

export function MaybePlaceholder({ children }: { children: string }) {
  if (!isPlaceholderText(children)) return children
  return <Placeholder>{children}</Placeholder>
}

type PlaceholderLinkProps = {
  href: string
  children: string
}

export function PlaceholderLink({ href, children }: PlaceholderLinkProps) {
  const external = href.startsWith('http')
  const placeholder = isPlaceholderText(children) || isPlaceholderHref(href)

  return (
    <a
      className="text-link"
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {placeholder ? <Placeholder>{children}</Placeholder> : children}
      {placeholder ? <PlaceholderBadge /> : null}
      {external ? <span className="visually-hidden"> Opens in a new tab.</span> : null}
    </a>
  )
}
