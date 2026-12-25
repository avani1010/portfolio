import { aboutCopy, aboutFacts, aboutStatus } from '../../data/profile';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" data-reveal="" className={styles.about}>
      <div className={styles.grid}>
        <div>
          <div className={styles.number}>01</div>
          <h2 className={styles.title}>About</h2>
          <div className={styles.facts}>
            {aboutFacts.map((fact) => (
              <div key={fact.label}>
                <div className={styles.factLabel}>{fact.label}</div>
                <div className={styles.factValue}>{fact.value}</div>
              </div>
            ))}
            <div>
              <div className={styles.statusLabel}>Status</div>
              <div className={styles.status}>
                <span className={styles.statusDot}></span>
                {aboutStatus}
              </div>
            </div>
          </div>
        </div>
        <div className={styles.card}>
          <p className={styles.lead}>
            <b className={styles.leadStrong}>{aboutCopy.lead}</b>
          </p>
          <p className={styles.body}>{aboutCopy.body}</p>
        </div>
      </div>
    </section>
  );
}
