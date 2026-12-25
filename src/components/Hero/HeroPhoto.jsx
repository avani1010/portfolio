// Resized to 640px wide (2× its ~315px display width) and converted to WebP at build time.
import portrait from '../../assets/images/avani-portrait.png?w=640&format=webp&quality=85';
import { profile } from '../../data/profile';
import styles from './HeroPhoto.module.css';

/** Hero portrait. Replace src/assets/images/avani-portrait.png to change it. */
export default function HeroPhoto() {
  return (
    <div className={styles.slot}>
      <div className={styles.frameHost}>
        <div className={styles.frame}>
          <img
            className={styles.image}
            src={portrait}
            alt={profile.name}
            draggable="false"
            // React 18 only knows the lowercase attribute; spread keeps ESLint happy.
            {...{ fetchpriority: 'high' }}
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}
