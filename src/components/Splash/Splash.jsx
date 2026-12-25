import styles from './Splash.module.css';

/** "booting portfolio" intro overlay — pure CSS animation, no JS timers. */
export default function Splash() {
  return (
    <div className={styles.splash} aria-hidden="true">
      <div className={styles.glow}></div>
      <div className={styles.panel}>
        <div className={styles.status}>
          <span className={styles.dot}></span>
          <span className={styles.statusText}>booting portfolio</span>
        </div>
        <div className={styles.command}>
          <span className={styles.dollar}>$</span> ./launch --avani
        </div>
        <div className={styles.track}>
          <div className={styles.bar}></div>
        </div>
        <div className={styles.caption}>welcome</div>
      </div>
    </div>
  );
}
