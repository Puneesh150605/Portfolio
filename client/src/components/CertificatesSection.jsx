import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { Reveal, Stagger, StaggerItem } from './Reveal'

export function CertificatesSection({ certificates }) {
  const list = certificates || []

  return (
    <section className="section certificates" id="certificates">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">Credentials</p>
          <h2 className="section__title">Certificates</h2>
        </Reveal>
      </div>
      <Stagger className="cert__grid">
        {list.map((c) => (
          <StaggerItem key={c.name}>
            <motion.article
              className="cert-card"
              whileHover={{ y: -5, rotate: -0.5 }}
              transition={{ duration: 0.22 }}
            >
              <div className="cert-card__icon">
                <FiAward size={22} />
              </div>
              <h3 className="cert-card__name">{c.name}</h3>
              <p className="cert-card__issuer">{c.issuer}</p>
              <p className="cert-card__period">{c.period}</p>
              {c.linkUrl && (
                <a href={c.linkUrl} className="cert-card__link" target="_blank" rel="noreferrer">
                  {c.linkLabel || 'Link'}
                </a>
              )}
            </motion.article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
