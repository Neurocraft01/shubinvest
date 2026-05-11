'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { TrendingUp, Menu, X } from 'lucide-react'
import styles from './Nav.module.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="navigation" aria-label="Main navigation">
      <a href="/" className={styles.logo} aria-label="ShubInvests home">
        <div className={styles.logoMark} aria-hidden="true">
          <TrendingUp size={18} strokeWidth={2.5} />
        </div>
        <span className={styles.logoText}>ShubInvests</span>
      </a>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`} role="list">
        <li><a href="/#home" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="/#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="/#features" onClick={() => setMenuOpen(false)}>Approach</a></li>
        <li><a href="/#pricing" onClick={() => setMenuOpen(false)}>Pricing</a></li>
        <li><a href="/#compliance" onClick={() => setMenuOpen(false)}>Compliance</a></li>
        <li><a href="/about" onClick={() => setMenuOpen(false)}>About Me</a></li>
        <li>
          <a href="/#investor-support" className={styles.cta} onClick={() => setMenuOpen(false)}>
            Investor Support
          </a>
        </li>
      </ul>

      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </nav>
  )
}
