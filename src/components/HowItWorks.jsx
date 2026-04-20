import { useEffect, useRef } from 'react';
import styles from './HowItWorks.module.css';

const steps = [
  {
    num: '1', title: 'Create Your Profile',
    desc: "Sign up and tell us what kind of support or companionship you're looking for.",
    svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>),
  },
  {
    num: '2', title: 'Browse Companions',
    desc: 'Explore verified profiles with ratings, skills, and real-time availability near you.',
    svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>),
  },
  {
    num: '3', title: 'Book & Pay Securely',
    desc: 'Choose your companion, confirm the details, and pay safely through the app.',
    svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>),
  },
  {
    num: '4', title: 'Meet & Enjoy',
    desc: 'Connect with your companion and experience trusted, real-world support.',
    svg: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>),
  },
];

const SEG = 900;   // ms — time to draw one segment
const PAUSE = 1600; // ms — pause at each heart

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const seg1Ref    = useRef(null);
  const seg2Ref    = useRef(null);
  const seg3Ref    = useRef(null);
  const b1Ref      = useRef(null);
  const b2Ref      = useRef(null);
  const b3Ref      = useRef(null);
  const b4Ref      = useRef(null);
  const c1Ref      = useRef(null);
  const c2Ref      = useRef(null);
  const c3Ref      = useRef(null);
  const c4Ref      = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const activate = (heartRef, cardRef) => {
          heartRef.current?.classList.add(styles.heartGlow);
          cardRef.current?.classList.add(styles.cardActive);
        };

        // t=0 — heart 1 + card 1
        activate(b1Ref, c1Ref);

        // t=300ms — segment 1 starts drawing
        setTimeout(() => seg1Ref.current?.classList.add(styles.segDraw), 300);

        // t=300+SEG — segment 1 done → heart 2 + card 2
        setTimeout(() => activate(b2Ref, c2Ref), 300 + SEG);

        // t=300+SEG+PAUSE — segment 2 starts
        setTimeout(() => seg2Ref.current?.classList.add(styles.segDraw), 300 + SEG + PAUSE);

        // t=300+SEG*2+PAUSE — heart 3 + card 3
        setTimeout(() => activate(b3Ref, c3Ref), 300 + SEG * 2 + PAUSE);

        // t=300+SEG*2+PAUSE*2 — segment 3 starts
        setTimeout(() => seg3Ref.current?.classList.add(styles.segDraw), 300 + SEG * 2 + PAUSE * 2);

        // t=300+SEG*3+PAUSE*2 — heart 4 + card 4
        setTimeout(() => activate(b4Ref, c4Ref), 300 + SEG * 3 + PAUSE * 2);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="how-it-works" ref={sectionRef}>
      <div className="container">
        <div className={styles.head}>
          <span className="tag">How It Works</span>
          <h2 className="section-title">
            Book a Companion in <span className="g-text">4 Simple Steps</span>
          </h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Getting support has never been easier. Safe, fast, and fully organised.
          </p>
        </div>

        <div className={styles.badgesRow}>
          {/* 3 independent line segments between hearts */}
          <div className={`${styles.seg} ${styles.seg1}`} ref={seg1Ref} />
          <div className={`${styles.seg} ${styles.seg2}`} ref={seg2Ref} />
          <div className={`${styles.seg} ${styles.seg3}`} ref={seg3Ref} />

          {/* Heart badges */}
          {[
            { step: steps[0], ref: b1Ref },
            { step: steps[1], ref: b2Ref },
            { step: steps[2], ref: b3Ref },
            { step: steps[3], ref: b4Ref },
          ].map(({ step, ref }) => (
            <div key={step.num} className={styles.badgeWrap} ref={ref}>
              <div className={styles.badge}>
                {/* Radial glow — shows on heartGlow, no bounding-box artifacts */}
                <span className={styles.heartGlowBg} />
                <svg className={styles.heartSvg} viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id={`hg${step.num}`} x1="0" y1="0" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F98F11"/>
                      <stop offset="54%" stopColor="#F57C00"/>
                      <stop offset="100%" stopColor="#E65100"/>
                    </linearGradient>
                  </defs>
                  <path
                    d="M34 58 C34 58 8 42 8 24 C8 15.16 15.16 8 24 8 C28.42 8 32.5 9.96 34 13 C35.5 9.96 39.58 8 44 8 C52.84 8 60 15.16 60 24 C60 42 34 58 34 58Z"
                    stroke={`url(#hg${step.num})`}
                    strokeWidth="2"
                    fill="rgba(249,143,17,0.07)"
                  />
                </svg>
                <span className={styles.badgeNum}>{step.num}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Step cards */}
        <div className={styles.cardsRow}>
          {[
            { s: steps[0], ref: c1Ref },
            { s: steps[1], ref: c2Ref },
            { s: steps[2], ref: c3Ref },
            { s: steps[3], ref: c4Ref },
          ].map(({ s, ref }, i) => (
            <div key={s.num} ref={ref} className={styles.card} style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
              <div className={styles.cardIcon}>{s.svg}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
