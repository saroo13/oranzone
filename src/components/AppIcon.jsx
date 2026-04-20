import styles from './AppIcon.module.css';

/**
 * Shared icon component used across all sections.
 * size: 'sm' | 'md' | 'lg'
 * svg: a React SVG element
 */
export default function AppIcon({ svg, size = 'md' }) {
  return (
    <div className={`${styles.icon} ${styles[size]}`}>
      <div className={styles.glow} />
      <span className={styles.inner}>{svg}</span>
    </div>
  );
}
