import portrait from '../../assets/images/avani-portrait.png';
import { profile } from '../../data/profile';
import styles from './HeroPhoto.module.css';

/** Hero portrait. Replace src/assets/images/avani-portrait.png to change it. */
export default function HeroPhoto() {
  return (
    <div className={styles.slot}>
      <div className={styles.frameHost}>
        <div className={styles.frame}>
          <img className={styles.image} src={portrait} alt={profile.name} draggable="false" />
        </div>
      </div>
    </div>
  );
}
