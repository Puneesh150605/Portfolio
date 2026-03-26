import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiSend } from 'react-icons/fi'
import { Reveal } from './Reveal'

export function ContactSection({ profile }) {
  return (
    <section className="section contact" id="contact">
      <div className="contact__layout">
        <Reveal>
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="section__title">Let&apos;s build something</h2>
            <p className="section__lede contact__lede">
              Whether it&apos;s internships, collaborations, or open source — I&apos;d love to hear from you.
            </p>
            <ul className="contact__list">
              <li>
                <FiMail aria-hidden />
                <a href={`mailto:${profile?.email}`}>{profile?.email}</a>
              </li>
              <li>
                <FiPhone aria-hidden />
                <a href={`tel:${profile?.phone?.replace(/\s/g, '')}`}>{profile?.phone}</a>
              </li>
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <motion.form
            className="contact__form"
            onSubmit={(e) => e.preventDefault()}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <label className="sr-only" htmlFor="contact-name">
              Name
            </label>
            <input id="contact-name" name="name" type="text" placeholder="Your name" className="input" />
            <label className="sr-only" htmlFor="contact-email">
              Email
            </label>
            <input id="contact-email" name="email" type="email" placeholder="Email" className="input" />
            <label className="sr-only" htmlFor="contact-msg">
              Message
            </label>
            <textarea id="contact-msg" name="message" rows={4} placeholder="Message" className="input input--area" />
            <motion.button type="submit" className="btn btn--primary btn--full" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <FiSend style={{ marginRight: 8 }} />
              Send (wire to backend when ready)
            </motion.button>
            <p className="contact__hint">Hook this form to Nodemailer or a service — UI is ready.</p>
          </motion.form>
        </Reveal>
      </div>
    </section>
  )
}
