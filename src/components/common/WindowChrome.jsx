import styles from './WindowChrome.module.css';

/**
 * Traffic-light title bar.
 * @param {string} title      text shown next to the dots
 * @param {string} padding    bar padding (CSS shorthand)
 * @param {string} titleColor colour of the title text
 */
export default function WindowChrome({ title, padding, titleColor }) {
  return (
    <div className={styles.bar} style={{ padding }}>
      <span className={`${styles.dot} ${styles.red}`}></span>
      <span className={`${styles.dot} ${styles.yellow}`}></span>
      <span className={`${styles.dot} ${styles.green}`}></span>
      <span className={styles.title} style={{ color: titleColor }}>
        {title}
      </span>
    </div>
  );
}
