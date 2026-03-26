import { motion } from 'framer-motion'
import { Reveal } from './Reveal'

function Avatar({ initials }) {
  return (
    <motion.div
      className="about__avatar"
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <span>{initials}</span>
    </motion.div>
  )
}

export function AboutSection({ profile }) {
  return (
    <section className="section about" id="about">
      <div className="section__head">
        <Reveal>
          <p className="eyebrow">Introduction</p>
          <h2 className="section__title">About me</h2>
        </Reveal>
      </div>
      <div className="about__layout">
        <Reveal delay={0.08}>
          <div className="about__card about__card--portrait">
            <Avatar initials={profile?.avatarInitials} />
            <p className="about__location">{profile?.location}</p>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="about__card about__card--text">
            <p className="about__bio">{profile?.bio}</p>
            <ul className="about__meta">
              <li>
                <span className="label">Email</span>
                <a href={`mailto:${profile?.email}`}>{profile?.email}</a>
              </li>
              <li>
                <span className="label">Phone</span>
                <a href={`tel:${profile?.phone?.replace(/\s/g, '')}`}>{profile?.phone}</a>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
