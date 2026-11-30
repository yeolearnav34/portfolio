import { profile, sections } from '../data/portfolio.ts'
import { Section } from './Section.tsx'
import { MaybePlaceholder } from './text.tsx'

export function About() {
  const section = sections[0]
  return (
    <Section
      id={section.id}
      index={section.index}
      title={section.label}
    >
      <div className="about-lead">
        {profile.aboutSentences.map((sentence) => (
          <p key={sentence}>
            <MaybePlaceholder>{sentence}</MaybePlaceholder>
          </p>
        ))}
      </div>
    </Section>
  )
}
