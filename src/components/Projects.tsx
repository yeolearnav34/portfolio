import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { projects, sections } from '../data/portfolio.ts'
import type { Project } from '../data/portfolio.ts'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.ts'
import { Prism } from './Prism.tsx'
import { Section } from './Section.tsx'
import { MaybePlaceholder, PlaceholderLink } from './text.tsx'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    stageRef.current?.style.setProperty('--tilt-y', (x * 16).toFixed(2))
    stageRef.current?.style.setProperty('--tilt-x', (y * -12).toFixed(2))
  }

  function resetTilt() {
    stageRef.current?.style.setProperty('--tilt-x', '0')
    stageRef.current?.style.setProperty('--tilt-y', '0')
  }

  return (
    <article id={project.id} className={`project-card accent-${project.accent}`} tabIndex={-1}>
      <div
        className="project-stage"
        ref={stageRef}
        onPointerMove={tilt}
        onPointerLeave={resetTilt}
        aria-hidden="true"
      >
        <Prism />
      </div>
      <div className="project-copy">
        <p className="caption">Interactive 3D Preview</p>
        <h3>
          Project {index + 1}
          <span className="title-placeholder">
            <MaybePlaceholder>{project.title}</MaybePlaceholder>
          </span>
        </h3>
        <dl className="facts">
          <div>
            <dt>Problem</dt>
            <dd>
              <MaybePlaceholder>{project.problem}</MaybePlaceholder>
            </dd>
          </div>
          <div>
            <dt>Solution and architecture</dt>
            <dd>
              <MaybePlaceholder>{project.solution}</MaybePlaceholder>
            </dd>
          </div>
          <div>
            <dt>Tech stack</dt>
            <dd>
              <MaybePlaceholder>{project.stack}</MaybePlaceholder>
            </dd>
          </div>
          <div>
            <dt>Personal contribution</dt>
            <dd>
              <MaybePlaceholder>{project.contribution}</MaybePlaceholder>
            </dd>
          </div>
          <div>
            <dt>Repository</dt>
            <dd>
              <PlaceholderLink href={project.repositoryHref}>
                {project.repositoryLabel}
              </PlaceholderLink>
            </dd>
          </div>
          <div>
            <dt>Live Demo</dt>
            <dd>
              <PlaceholderLink href={project.docsHref}>{project.docsLabel}</PlaceholderLink>
            </dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

export function Projects() {
  const section = sections[3]
  return (
    <Section
      id={section.id}
      index={section.index}
      title={section.label}
    >
      <div className="stack">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
      <div className="timeline-block">
        <h3>Project timeline</h3>
        <ol className="timeline">
          {projects.map((project, index) => (
            <li key={project.id}>
              <a href={`#${project.id}`}>
                <span className="timeline-kicker">Project {index + 1}</span>
                <span className="timeline-date">
                  <MaybePlaceholder>{project.timelineLabel}</MaybePlaceholder>
                </span>
                <span className="timeline-title">
                  <MaybePlaceholder>{project.title}</MaybePlaceholder>
                </span>
                <span className="timeline-problem">
                  <MaybePlaceholder>{project.problem}</MaybePlaceholder>
                </span>
                <span className="visually-hidden">Jump to project {index + 1} details.</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
