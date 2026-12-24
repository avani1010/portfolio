import styles from './Background.module.css';

/** Fixed night-sky gradient with stars + subtle scanlines. */
export function SkyBackdrop() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <div className={styles.stars}></div>
      <div className={styles.scanlines}></div>
    </div>
  );
}

/** Animated aurora blobs layered over the sky. */
export function AuroraBackdrop() {
  return (
    <div className={styles.aurora} aria-hidden="true">
      <div className={`${styles.blob} ${styles.blob1}`}></div>
      <div className={`${styles.blob} ${styles.blob2}`}></div>
      <div className={`${styles.blob} ${styles.blob3}`}></div>
      <div className={`${styles.blob} ${styles.blob4}`}></div>
      <div className={styles.auroraVignette}></div>
    </div>
  );
}

/** Darkened left/right edges, drawn above page content. */
export function EdgeVignette() {
  return <div className={styles.edgeVignette} aria-hidden="true"></div>;
}
