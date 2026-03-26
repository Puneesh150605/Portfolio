import { usePortfolio } from './hooks/usePortfolio'
import { NavBar } from './components/NavBar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { EducationSection, TrainingSection } from './components/TimelineSection'
import { CertificatesSection } from './components/CertificatesSection'
import { ExtraSection } from './components/ExtraSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { motion, AnimatePresence } from 'framer-motion'

function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden>
      <motion.span
        className="section-divider__line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-20%' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}

export default function App() {
  const data = usePortfolio()
  const { profile, socials, skills, projects, education, training, certificates, extracurricular, loading, _source } =
    data

  return (
    <div className="app">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <NavBar name={profile?.name} />
      <AnimatePresence>
        {loading && (
          <motion.div
            className="load-bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            style={{ transformOrigin: 'left' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>
      <main id="main">
        <HeroSection profile={profile} socials={socials} />
        <SectionDivider />
        <AboutSection profile={profile} />
        <SectionDivider />
        <SkillsSection skills={skills} />
        <SectionDivider />
        <ProjectsSection projects={projects} />
        <SectionDivider />
        <EducationSection education={education} />
        <SectionDivider />
        <TrainingSection training={training} />
        <SectionDivider />
        <CertificatesSection certificates={certificates} />
        <SectionDivider />
        <ExtraSection extracurricular={extracurricular} />
        <SectionDivider />
        <ContactSection profile={profile} />
      </main>
      <Footer profile={profile} socials={socials} dataSource={_source} />
    </div>
  )
}
