import { FiGithub, FiHeart, FiLinkedin } from 'react-icons/fi'

export function Footer({ profile, socials, dataSource }) {
  const year = new Date().getFullYear()
  const gh = socials?.find((s) => s.icon === 'github')
  const li = socials?.find((s) => s.icon === 'linkedin')

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          © {year} {profile?.name}. Crafted with <FiHeart className="footer__heart" aria-hidden /> using React & Node.
          {dataSource === 'api' ? (
            <span className="footer__badge footer__badge--live" title="Content from MongoDB">
              Live data
            </span>
          ) : (
            <span className="footer__badge" title="Start MongoDB and run npm run seed in /server">
              Static fallback
            </span>
          )}
        </p>
        <div className="footer__links">
          {li && (
            <a href={li.url} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={20} />
            </a>
          )}
          {gh && (
            <a href={gh.url} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub size={20} />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
