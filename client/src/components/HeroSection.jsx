import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
}

export function HeroSection({ profile, socials }) {
  const letters = (profile?.name || 'Name').split('')

  return (
    <section className="hero" id="top">
      <div className="hero__aurora" aria-hidden>
        <motion.span
          className="hero__orb hero__orb--a"
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="hero__orb hero__orb--b"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <motion.span
          className="hero__orb hero__orb--c"
          animate={{ y: [0, -20, 0], x: [0, 12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="hero__grid" aria-hidden />

      <div className="hero__content">
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <span className="hero__pulse" />
          Open to opportunities
        </motion.div>

        <h1 className="hero__title">
          {letters.map((ch, i) => (
            <motion.span
              key={`${ch}-${i}`}
              className="hero__letter"
              initial={{ opacity: 0, y: 48, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: 0.08 * i,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {ch === ' ' ? '\u00a0' : ch}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero__headline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.55 }}
        >
          {profile?.headline}
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
        >
          <motion.a href="#projects" className="btn btn--primary" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            View projects
          </motion.a>
          <motion.a
            href="/Puneesh-CV.pdf"
            className="btn btn--ghost"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            download
          >
            View CV
          </motion.a>
          <motion.a href="#contact" className="btn btn--ghost" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            Get in touch
          </motion.a>
        </motion.div>

        <motion.div
          className="hero__socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.5 }}
        >
          {(socials || []).map((s, i) => {
            const Icon = iconMap[s.icon] || FiMail
            return (
              <motion.a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="hero__social"
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.06 }}
              >
                <Icon size={20} />
              </motion.a>
            )
          })}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll"
        aria-label="Scroll to about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <FiArrowDown />
      </motion.a>
    </section>
  )
}
