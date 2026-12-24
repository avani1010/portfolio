import { skillGroups, skillsIntro } from '../../data/skills';
import Icon from '../icons/Icon';
import styles from './Skills.module.css';

function SkillChip({ name, icon }) {
  return (
    <span className={`${styles.chip} ${icon ? styles.withIcon : ''}`}>
      {icon && <img src={icon} alt="" width="22" height="22" className={styles.chipIcon} />}
      {name}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" data-reveal="" className={styles.skills}>
      <div className={styles.eyebrow}>{skillsIntro.eyebrow}</div>
      <h2 className={styles.title}>{skillsIntro.title}</h2>
      <div className={styles.grid}>
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className={`${styles.group} ${group.variant === 'accent' ? styles.accent : ''}`}
          >
            <div className={styles.groupHeader} style={{ color: group.iconColor }}>
              <Icon name={group.icon} size={20} />
              <span className={styles.groupTitle}>{group.title}</span>
            </div>
            <div className={styles.chips}>
              {group.items.map((item) => (
                <SkillChip key={item.name} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
