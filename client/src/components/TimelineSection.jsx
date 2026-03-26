import { motion } from 'framer-motion'
import { Reveal, Stagger, StaggerItem } from './Reveal'

export function EducationSection({ education }) {
  return (
    <section className="section timeline-section" id="education">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">Academic path</p>
          <h2 className="section__title">Education</h2>
        </Reveal>
      </div>
      <Timeline items={education} variant="education" />
    </section>
  )
}

export function TrainingSection({ training }) {
  return (
    <section className="section timeline-section" id="training">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">Hands-on learning</p>
          <h2 className="section__title">Training</h2>
        </Reveal>
      </div>
      <Timeline items={training} variant="training" />
    </section>
  )
}

function Timeline({ items, variant }) {
  const list = items || []
  return (
    <div className={`timeline timeline--${variant}`}>
      <div className="timeline__rail" aria-hidden />
      <Stagger className="timeline__items">
        {list.map((item, i) => (
          <StaggerItem key={`${item.title}-${i}`}>
            <motion.article
              className="timeline__card"
              whileHover={{ x: variant === 'education' ? 6 : -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <span className="timeline__dot" />
              <p className="timeline__period">{item.period}</p>
              <h3 className="timeline__title">{item.title}</h3>
              <p className="timeline__org">
                {item.org}
                {item.location ? ` · ${item.location}` : ''}
              </p>
              {item.detail && <p className="timeline__detail">{item.detail}</p>}
              {(item.bullets || []).length > 0 && (
                <ul className="timeline__bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  )
}
