import { education } from '../../data/journey';
import Icon from '../icons/Icon';
import styles from './Sidebar.module.css';

/** Sticky sidebar card listing degrees. */
export default function EducationCard() {
  return (
    <div className={`${styles.card} ${styles.education}`}>
      <div className={styles.header}>
        <Icon name="graduationCap" size={15} strokeWidth={1.7} stroke="#cdbbff" />
        <span className={styles.educationHeading}>Education</span>
      </div>
      {education.map((item) => (
        <div key={item.degree} className={styles.eduItem}>
          <div>
            <div className={styles.period}>{item.period}</div>
            <h4 className={styles.degree}>{item.degree}</h4>
            <div className={styles.school} style={{ fontSize: item.schoolFontSize }}>
              {item.school}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
