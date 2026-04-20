import AppIcon from './AppIcon';
import styles from './Services.module.css';

const services = [
  {
    tag: 'Support Companion Service',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polygon points="10 8 16 12 10 16 10 8"/>
      </svg>
    ),
    title: 'Employ a Daily Help Companion',
    sub: 'Your Task, Travel & City Life Personal Companion',
    desc: 'Navigating daily chores alone or discovering your path in a strange city can be exhausting. Oranzone lets you engage a companion in India to easily navigate real-life scenarios — with a personal touch that offers tangible assistance.',
    listLabel: 'Our Support Companions Help With:',
    list: [
      'Direction, local assistance and urban exploration',
      'Daily duties and errands',
      'Transportation and travel help',
      'Going to appointments or meetings',
      'Confidently travelling around fresh sights',
    ],
    reasonsTitle: 'Why Choose Our Help Companions',
    reasons: [
      'Confirmed profiles with background and identification checks',
      'Open pricing — no hidden extra fees',
      'Secure online booking and payment',
      'Flexible availability depending on your timetable',
      'Instant option to locate a nearby companion',
    ],
  },
  {
    tag: 'Event & Parties Service',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: 'Set Up a Companion for Social Events',
    sub: 'Never Go to an Event Alone Again',
    desc: 'Without the right company, social gatherings can seem daunting. Oranzone lets you arrange a companion for parties, events, and meetings — boosting your confidence and helping you savour every moment.',
    listLabel: 'Perfect for Every Occasion:',
    list: [
      'Social events and celebrations',
      'Corporate events and networking',
      'Celebrations and weddings',
      'Informal events and casual meetings',
      'Social group activities and outings',
    ],
    reasonsTitle: 'Why Select Our Event Companions',
    reasons: [
      'Trusted and confirmed companions only',
      'Experience handling all social environments',
      'Precise event costing agreed ahead of time',
      'Organised and safe meeting arrangements',
      'Appoint someone for any event, any time',
    ],
  },
];

export default function Services() {
  return (
    <section className={`section ${styles.bg}`} id="services">
      <div className="container">
        <div className={styles.head}>
          <span className="tag">Our Services</span>
          <h2 className="section-title">
            Two Ways We <span className="g-text">Support You</span>
          </h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            From daily errands to grand social events — Oranzone has a trusted companion for every need.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((s) => (
            <div key={s.title} className={styles.card}>
              <span className={styles.sTag}>{s.tag}</span>
              <AppIcon svg={s.svg} size="lg" />
              <h3>{s.title}</h3>
              <div className={styles.sub}>{s.sub}</div>
              <p>{s.desc}</p>
              <div className={styles.listLabel}>{s.listLabel}</div>
              <ul className={styles.list}>
                {s.list.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className={styles.reasons}>
                <h5>{s.reasonsTitle}</h5>
                <ul>
                  {s.reasons.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
