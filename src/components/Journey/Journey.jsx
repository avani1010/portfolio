import { journey, journeyIntro } from '../../data/journey';
import EducationCard from './EducationCard';
import ExperienceCard from './ExperienceCard';
import JourneyEntry from './JourneyEntry';
import styles from './Journey.module.css';

export default function Journey() {
  return (
    <section id="journey" className={styles.journey}>
      <div className={styles.main}>
        <div data-reveal="" className={styles.header}>
          <div className={styles.eyebrow}>{journeyIntro.eyebrow}</div>
          <h2 className={styles.title}>{journeyIntro.title}</h2>
        </div>

        <p className={styles.lead}>{journeyIntro.lead}</p>

        <div className={styles.timeline}>
          <div className={styles.rail}></div>
          <div data-reveal="" className={styles.leadSpacer}></div>
          {journey.map((entry) => (
            <JourneyEntry key={entry.title || entry.label} entry={entry} />
          ))}
        </div>
      </div>

      <aside className={styles.sidebar}>
        <ExperienceCard />
        <EducationCard />
      </aside>
    </section>
  );
}
