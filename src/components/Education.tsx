import { achievements, education, sections } from '../data/portfolio.ts'
import { Section } from './Section.tsx'
import { MaybePlaceholder, PlaceholderLink } from './text.tsx'

export function Education() {
  const section = sections[4]
  return (
    <Section
      id={section.id}
      index={section.index}
      title={section.label}
    >
      <article className="detail-card">
        <h3>Degree</h3>
        <dl className="facts">
          <div>
            <dt>Degree</dt>
            <dd>
              <MaybePlaceholder>{education.degree}</MaybePlaceholder>
            </dd>
          </div>
          <div>
            <dt>Institution</dt>
            <dd>
              <MaybePlaceholder>{education.institution}</MaybePlaceholder>
            </dd>
          </div>
          <div>
            <dt>Duration / Graduation</dt>
            <dd>
              <MaybePlaceholder>{education.graduation}</MaybePlaceholder>
            </dd>
          </div>
        </dl>
      </article>
      <div className="timeline-block">
        <h3>Achievements</h3>
        <ol className="timeline">
          {achievements.map((achievement) => (
            <li key={achievement.id}>
              <article className="achievement" id={achievement.id} tabIndex={-1}>
                <p className="timeline-date">
                  <MaybePlaceholder>{achievement.date}</MaybePlaceholder>
                </p>
                <h4>
                  <MaybePlaceholder>{achievement.title}</MaybePlaceholder>
                </h4>
                <p>
                  <MaybePlaceholder>{achievement.detail}</MaybePlaceholder>
                </p>
                <p>
                  <PlaceholderLink href={achievement.verifyHref}>
                    {achievement.verifyLabel}
                  </PlaceholderLink>
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
