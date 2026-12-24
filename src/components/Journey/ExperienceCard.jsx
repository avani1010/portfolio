import { experience } from '../../data/journey';
import Icon from '../icons/Icon';
import styles from './Sidebar.module.css';

/** Sticky sidebar card listing roles at the current/previous employer. */
export default function ExperienceCard() {
  return (
    <div className={`${styles.card} ${styles.experience}`}>
      <div className={styles.header}>
        <Icon name="briefcase" size={15} strokeWidth={1.7} stroke="#E9F95B" />
        <span className={styles.experienceHeading}>Work Experience</span>
      </div>
      <div className={styles.company}>
        <div>
          <div className={styles.companyName}>
            {`${experience.company} `}
            <span className={styles.companyNote}>{experience.companyNote}</span>
          </div>
          <div className={styles.companyLocation}>{experience.location}</div>
        </div>
      </div>
      <div className={styles.roles}>
        {experience.roles.map((role) => (
          <div key={role.title}>
            <div className={styles.period}>{role.period}</div>
            <h4 className={`${styles.roleTitle} ${role.team ? styles.withTeam : ''}`}>
              {role.title}
            </h4>
            {role.team && <div className={styles.team}>{role.team}</div>}
            <p className={styles.roleDescription} style={{ color: role.color }}>
              {role.description}
              {role.trailingBreaks && (
                <>
                  <br />
                  <br />
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
