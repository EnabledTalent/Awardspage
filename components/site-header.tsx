'use client'

import Image from 'next/image'
import { useState } from 'react'

const navigationItems = ['Certification', 'Awards', 'Winners', 'About us', 'Contact']

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className={`hero-nav${isMenuOpen ? ' hero-nav-open' : ''}`}>
      <a className="hero-brand" href="/" aria-label="Enabled Talent home">
        <span className="hero-brand-mark">
          <Image
            src="/assets/hero section/enabled logo.svg"
            alt=""
            width={36}
            height={36}
            className="hero-brand-logo"
          />
        </span>
      </a>

      <button
        type="button"
        className="hero-menu-toggle"
        aria-label="Open navigation menu"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-nav-menu"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className="hero-menu" aria-label="Primary">
        {navigationItems.map((item) => (
          <a key={item} href="/" className="hero-menu-link">
            {item}
          </a>
        ))}
      </nav>

      <a href="/" className="hero-nav-cta">
        Get Certified
      </a>

      <div id="mobile-nav-menu" className={`hero-mobile-menu${isMenuOpen ? ' hero-mobile-menu-open' : ''}`}>
        {navigationItems.map((item) => (
          <a key={item} href="/" className="hero-mobile-menu-link" onClick={() => setIsMenuOpen(false)}>
            {item}
          </a>
        ))}
      </div>
    </header>
  )
}
