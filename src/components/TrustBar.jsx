import styles from './TrustBar.module.css';

const items = [
  {
    label: 'Background Verified',
    sub: 'Full checks done',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    ),
  },
  {
    label: 'ID Checked',
    sub: 'Identity verified',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <circle cx="8" cy="12" r="2"/>
        <path d="M14 9h4M14 12h4M14 15h2"/>
      </svg>
    ),
  },
  {
    label: 'Secure Payments',
    sub: 'Encrypted & safe',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
  },
  {
    label: 'Rated & Reviewed',
    sub: '4.9★ average score',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
  },
  {
    label: 'Pan India Service',
    sub: 'All major cities',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
];

export default function TrustBar() {
  return (
    <div className={styles.bar}>
      <div className="container">
        <div className={styles.list}>
          {items.map((item, i) => (
            <div key={item.label} className={styles.wrapper}>
              <div className={styles.item}>
                <div className={styles.iconWrap}>
                  <span className={styles.iconGlow} />
                  <span className={styles.icon}>{item.svg}</span>
                </div>
                <div className={styles.text}>
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.sub}>{item.sub}</span>
                </div>
              </div>
              {i < items.length - 1 && <div className={styles.divider} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
