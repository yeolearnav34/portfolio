import { contributions, saiRepository, sections } from '../data/portfolio.ts'
import { Section } from './Section.tsx'
import { MaybePlaceholder, PlaceholderLink } from './text.tsx'

export function Contributions() {
  const section = sections[2]
  return (
    <Section
      id={section.id}
      index={section.index}
      title={section.label}
    >
      <article className="repo-card">
        <h3>S&amp;AI-Projects repository</h3>
        <p>
          <PlaceholderLink href={saiRepository.href}>{saiRepository.name}</PlaceholderLink>
        </p>
      </article>
      <div className="stack">
        {contributions.map((contribution, index) => (
          <article
            key={contribution.id}
            id={contribution.id}
            className="detail-card"
            tabIndex={-1}
          >
            <h3>Contribution {index + 1}</h3>
            <dl className="facts">
              <div>
                <dt>Task ID</dt>
                <dd>
                  <MaybePlaceholder>{contribution.taskId}</MaybePlaceholder>
                </dd>
              </div>
              <div>
                <dt>Pull request</dt>
                <dd>
                  <PlaceholderLink href={contribution.href}>{contribution.title}</PlaceholderLink>
                </dd>
              </div>
              <div>
                <dt>Code changes</dt>
                <dd>
                  <MaybePlaceholder>{contribution.changes}</MaybePlaceholder>
                </dd>
              </div>
              <div>
                <dt>Technical rationale</dt>
                <dd>
                  <MaybePlaceholder>{contribution.rationale}</MaybePlaceholder>
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </Section>
  )
}
