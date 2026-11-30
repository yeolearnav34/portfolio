import { contactLinks, sections } from '../data/portfolio.ts'
import { Section } from './Section.tsx'
import { MaybePlaceholder, PlaceholderBadge } from './text.tsx'
import { isPlaceholderHref, isPlaceholderText } from '../data/portfolio.ts'

export function Contact() {
  const section = sections[5]
  return (
    <Section
      id={section.id}
      index={section.index}
      title={section.label}
    >
      <ul className="contact-list">
        {contactLinks.map((link) => {
          const external = link.href.startsWith('http')
          const placeholder = isPlaceholderText(link.display) || isPlaceholderHref(link.href)
          return (
            <li key={link.id}>
              <a
                className={`contact-card contact-${link.id}`}
                href={link.href}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="contact-label">{link.label}</span>
                <span className="contact-address">
                  <MaybePlaceholder>{link.display}</MaybePlaceholder>
                </span>
                {placeholder ? <PlaceholderBadge /> : null}
                <span className="contact-action">
                  {link.id === 'email' ? 'Compose email' : 'Open profile'}
                  {external ? (
                    <span className="visually-hidden"> Opens in a new tab.</span>
                  ) : null}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
