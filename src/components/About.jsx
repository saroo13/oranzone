import AppIcon from './AppIcon';
import styles from './About.module.css';

const cards = [
  {
    title: 'Real Connections',
    desc: 'Genuine human interaction for every situation — not bots, not auto-matching.',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    title: 'Fully Vetted',
    desc: 'Every companion undergoes thorough background and identity verification.',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    ),
  },
  {
    title: 'City-Wide',
    desc: 'Find companions across all major Indian cities, any time you need them.',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    title: 'Judgement-Free',
    desc: 'Safe, private, and respectful service for every kind of need.',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className={styles.grid}>

          <div className={styles.text}>
            <span className="tag">Who We Are</span>
            <h2 className="section-title">
              Actual Human Contact,<br />
              <span className="g-text">Real-World Support</span>
            </h2>
            <p>
              Oranzone links you with vetted companions close by — whether you are new to a city,
              need assistance running errands, or wish for a friend for a social occasion.
            </p>
            <p>
              People seeking social visibility or practical help without the embarrassment,
              uncertainty, or safety issues of conventional platforms are our target audience.
            </p>
            <p>
              Every contact is arranged, safe, and based on trust — from event companions
              to local help companions.
            </p>
            <a href="#services" className="btn-primary" style={{ marginTop: '10px' }}>Explore Services</a>
          </div>

          <div className={styles.cards}>
            {cards.map((c) => (
              <div key={c.title} className={styles.card}>
                <AppIcon svg={c.svg} size="md" />
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
