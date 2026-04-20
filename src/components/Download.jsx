import StoreButtons from './StoreButtons';
import styles from './Download.module.css';

export default function Download() {
  return (
    <section className="section" id="download">
      <div className="container">
        <div className={styles.wrap}>
          <span className="tag" style={{ marginBottom: '22px' }}>Download Now</span>
          <h2 className={styles.title}>
            You&apos;re Never Alone<br />with <span className="g-text">Oranzone</span>
          </h2>
          <p className={styles.desc}>
            Join thousands of users across India who&apos;ve found their trusted companion.
            Available free on iOS and Android.
          </p>
          <div className={styles.btns}>
            <StoreButtons />
          </div>
        </div>
      </div>
    </section>
  );
}
