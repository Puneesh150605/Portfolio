import { motion } from 'framer-motion'
import { Reveal, Stagger, StaggerItem } from './Reveal'

export function SkillsSection({ skills }) {
  const list = skills || []

  return (
    <section className="section skills" id="skills">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">Capabilities</p>
          <h2 className="section__title">Skills & tools</h2>
          <p className="section__lede">
            From systems programming to modern web stacks — a snapshot of what I work with daily.
          </p>
        </Reveal>
      </div>
      <Stagger className="skills__grid">
        {list.map((cat) => (
          <StaggerItem key={cat.category}>
            <motion.article
              className="skill-card"
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              layout
            >
              <div className="skill-card__glow" aria-hidden />
              <h3 className="skill-card__title">{cat.category}</h3>
              <ul className="skill-card__tags">
                {(cat.items || []).map((item) => (
                  <li key={item}>
                    <motion.span
                      className="tag"
                      whileHover={{ scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                    >
                      {item}
                    </motion.span>
                  </li>
                ))}
              </ul>
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
