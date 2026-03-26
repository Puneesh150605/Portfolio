import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { Reveal } from './Reveal'

export function ExtraSection({ extracurricular }) {
  const item = extracurricular?.[0]
  if (!item) return null

  return (
    <section className="section extra" id="highlights">
      <Reveal>
        <div className="extra__card">
          <motion.div
            className="extra__icon"
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiStar size={26} />
          </motion.div>
          <p className="eyebrow">Extra-curricular</p>
          <h2 className="extra__title">{item.title}</h2>
          <p className="extra__period">{item.period}</p>
          <p className="extra__desc">{item.description}</p>
        </div>
      </Reveal>
    </section>
  )
}
