import Icon from '../icons/Icon';
import styles from './JourneyEntry.module.css';

const cx = (...classes) => classes.filter(Boolean).join(' ');

function RoleCard({ entry }) {
  const { variant, tone = {} } = entry;
  const toneVars = {
    '--subtitle-color': tone.subtitle,
    '--summary-color': tone.summary,
  };

  const content = (
    <>
      <div className={styles.meta}>
        <span className={styles.period}>{entry.period}</span>
      </div>
      <h3 className={styles.roleTitle}>{entry.title}</h3>
      <div className={styles.subtitle}>{entry.subtitle}</div>
      <p className={styles.summary}>{entry.summary}</p>
      <div className={styles.highlights}>
        {entry.highlights.map((text, i) => (
          <div key={i} className={styles.highlightRow}>
            <span className={styles.marker}>▹</span>
            <span className={styles.highlightText} style={{ color: tone.highlights?.[i] }}>
              {text}
            </span>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div className={cx(styles.card, styles[variant])} style={toneVars}>
      {variant === 'featured' ? <div className={styles.featuredInner}>{content}</div> : content}
    </div>
  );
}

function Quote({ entry }) {
  return (
    <div className={styles.quoteBody}>
      <div className={cx(styles.quoteLabel, styles[entry.accent])}>{entry.label}</div>
      <p className={cx(styles.quote, entry.emphasis && styles.emphasis)}>
        {entry.emphasis ? <span className={styles.upright}>{entry.text}</span> : entry.text}
      </p>
    </div>
  );
}

/** One row of the journey timeline: icon tile + role card or quote. */
export default function JourneyEntry({ entry }) {
  const isRole = entry.type === 'role';
  const tileVariant = isRole ? entry.variant : entry.accent;
  return (
    <div data-reveal="" className={styles.entry}>
      <div className={cx(styles.iconTile, styles[tileVariant])}>
        <Icon name={entry.icon} size={isRole ? 24 : 23} />
      </div>
      {isRole ? <RoleCard entry={entry} /> : <Quote entry={entry} />}
    </div>
  );
}
