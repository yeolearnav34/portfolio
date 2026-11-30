import { evidenceFor, sections, skillGroups } from '../data/portfolio.ts'
import { Section } from './Section.tsx'
import { MaybePlaceholder } from './text.tsx'

export function Skills() {
  const section = sections[1]
  return (
    <Section
      id={section.id}
      index={section.index}
      title={section.label}
    >
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <section key={group.id} className="skill-group" aria-labelledby={`${group.id}-title`}>
            <h3 id={`${group.id}-title`}>
              <MaybePlaceholder>{group.title}</MaybePlaceholder>
            </h3>
            <ul className="skill-pills">
              {group.skills.map((skill) => {
                const evidence = evidenceFor(skill)
                if (evidence) {
                  return (
                    <li key={skill.id}>
                      <a className="skill-pill-link" href={evidence.href} title={`Linked to ${evidence.label}`}>
                        <span className="skill-name">
                          <MaybePlaceholder>{skill.name}</MaybePlaceholder>
                        </span>
                      </a>
                    </li>
                  )
                }
                return (
                  <li key={skill.id} className="skill-pill">
                    <span className="skill-name">
                      <MaybePlaceholder>{skill.name}</MaybePlaceholder>
                    </span>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  )
}
