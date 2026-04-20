import { useState, useEffect } from 'react';
import { useTheme } from '../ThemeContext';
import styles from './Navbar.module.css';

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setMobileOpen(false);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className="container">
          <div className={styles.inner}>
            <a href="#home" className={styles.logo}>
              <img src="/Applogo.png" alt="Oranzone" className={styles.logoImg} />
              <span className={styles.logoName}>Oranzone</span>
            </a>
            <ul className={styles.links}>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#features">Features</a></li>
            </ul>
            <div className={styles.rightActions}>
              <button
                className={styles.themeToggle}
                onClick={toggle}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                <span className={styles.toggleTrack} data-theme={theme}>
                  <span className={styles.toggleThumb}>
                    {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
                  </span>
                </span>
              </button>
              <a href="#download" className="btn-primary">Download App</a>
            </div>
            <button
              className={styles.hamburger}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`${styles.mobNav} ${mobileOpen ? styles.open : ''}`} role="dialog" aria-label="Navigation">
        <button className={styles.mobClose} onClick={close} aria-label="Close menu">✕</button>
        <a href="#about"        onClick={close}>About</a>
        <a href="#services"     onClick={close}>Services</a>
        <a href="#how-it-works" onClick={close}>How It Works</a>
        <a href="#features"     onClick={close}>Features</a>
        <button className={styles.themeToggleMob} onClick={toggle} aria-label="Toggle theme">
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        <a href="#download" onClick={close} className="btn-primary">Download App</a>
      </div>
    </>
  );
}
