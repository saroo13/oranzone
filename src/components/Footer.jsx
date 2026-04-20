import styles from './Footer.module.css';

const cols = [
  {
    title: 'Services',
    links: ['Support Companion', 'Event Companion', 'Travel Companion', 'Daily Help'],
  },
  {
    title: 'Company',
    links: ['About Us', 'How It Works', 'Become a Companion', 'Contact'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Safety', 'Support'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <a href="#home" className={styles.logo}>
              <img src="/Applogo.png" alt="Oranzone" className={styles.logoImg} />
              <span className={styles.logoName}>Oranzone</span>
            </a>
            <p>
              India&apos;s trusted companion service — connecting people with verified, reliable
              companions for everyday support and social events.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.title} className={styles.col}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Oranzone. All rights reserved. Made with ❤️ in India.</p>
          <div className={styles.socials}>
            {['𝕏', 'in', 'f', '▶'].map((s, i) => (
              <a key={i} href="#" className={styles.social} aria-label={`Social ${i}`}>
                <em>{s}</em>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
