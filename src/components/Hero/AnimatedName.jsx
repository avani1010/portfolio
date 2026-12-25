import styles from './AnimatedName.module.css';

/** Stagger between consecutive letters (spaces don't count). The start delay
 *  comes from the --intro-delay CSS variable (shorter on repeat visits). */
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
        const delay = `calc(var(--intro-delay) + ${STAGGER_MS * letterIndex++}ms)`;
        return (
          <span
            key={i}
            className={styles.letter}
            style={{ animationDelay: delay }}
            aria-hidden="true"
          >
            {char}
          </span>
        );
      })}
    </h2>
  );
}
