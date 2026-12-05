import { useEffect, useId, useState } from 'react'
import { profile } from '../data/content'
import type { Theme } from '../hooks/theme'
import { ThemeToggle } from './ThemeToggle'

type Props = {
  theme: Theme
  onToggleTheme: () => void
}

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#canvas', label: 'Personal canvas' },
  { href: '#practice', label: 'Practice' },
  { href: '#contact', label: 'Contact' },
]

export function Header({ theme, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 720px)')
    const onChange = () => {
      if (mq.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <div className="shell nav-inner">
        <a className="brand" href="#top" onClick={close}>
          {profile.shortName}
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className={`nav-drawer${open ? ' is-open' : ''}`}
        id={menuId}
        hidden={!open}
      >
        <nav className="shell" aria-label="Mobile">
          <ul className="nav-drawer-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} onClick={close}>
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
