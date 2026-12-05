import { profile } from '../data/content'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <span>© {profile.name}</span>
        <nav className="footer-links" aria-label="Footer">
          <a href={`mailto:${profile.email}`}>mail</a>
          <span aria-hidden="true">·</span>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            github
          </a>
          <span aria-hidden="true">·</span>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            linkedin
          </a>
        </nav>
      </div>
    </footer>
  )
}
