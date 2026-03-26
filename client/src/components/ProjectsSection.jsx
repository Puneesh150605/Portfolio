import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import { Reveal, Stagger, StaggerItem } from './Reveal'

export function ProjectsSection({ projects }) {
  const sorted = [...(projects || [])].sort((a, b) => (a.order || 0) - (b.order || 0))

  return (
    <section className="section projects" id="projects">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="section__title">Projects</h2>
          <p className="section__lede">
            Real-world builds focused on UX, performance, and measurable outcomes — sourced from your CV and stored
            in MongoDB.
          </p>
        </Reveal>
      </div>
      <Stagger className="projects__list">
        {sorted.map((p, i) => (
          <StaggerItem key={p.title}>
            <motion.article
              className="project-card"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <div className="project-card__bar" style={{ '--idx': i }} />
              <div className="project-card__top">
                <div>
                  <h3 className="project-card__title">{p.title}</h3>
                  <p className="project-card__period">{p.period}</p>
                </div>
                {p.githubUrl && (
                  <motion.a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-card__link"
                    aria-label={`${p.title} on GitHub`}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <FiExternalLink size={20} />
                  </motion.a>
                )}
              </div>
              <p className="project-card__summary">{p.summary}</p>
              {p.techStack && (
                <p className="project-card__tech">
                  <span className="label">Stack</span> {p.techStack}
                </p>
              )}
              <ul className="project-card__highlights">
                {(p.highlights || []).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
