import styles from './AnimatedName.module.css';

/** Delay before the first letter animates in (just after the splash leaves). */
const START_DELAY_MS = 1650;
/** Stagger between consecutive letters (spaces don't count). */
const STAGGER_MS = 55;

/** The hero name, revealed letter by letter. */
export default function AnimatedName({ text }) {
  let letterIndex = 0;
  return (
    <h2 className={styles.name} aria-label={text}>
      {Array.from(text).map((char, i) => {
        if (char === ' ') {
          return (
            <span key={i} className={styles.space} aria-hidden="true">
              {' '}
            </span>
          );
        }
        const delay = START_DELAY_MS + STAGGER_MS * letterIndex++;
        return (
          <span
            key={i}
            className={styles.letter}
            style={{ animationDelay: `${delay}ms` }}
            aria-hidden="true"
          >
            {char}
          </span>
        );
      })}
    </h2>
  );
}
