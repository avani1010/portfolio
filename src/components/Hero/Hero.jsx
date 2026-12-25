import { profile } from '../../data/profile';
import Icon from '../icons/Icon';
import AnimatedName from './AnimatedName';
import HeroPhoto from './HeroPhoto';
import Terminal from './Terminal';
import styles from './Hero.module.css';

export default function Hero() {
  const { headline } = profile;
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.main}>
        <div className={styles.identity}>
          <div>
            <AnimatedName text={profile.name} />
            <div className={styles.links}>
              <a href={`mailto:${profile.email}`} className={styles.link}>
                <Icon name="mail" size={14} strokeWidth={1.8} />
                {profile.email}
              </a>
              <a
                href={profile.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <Icon name="linkedin" size={14} strokeWidth={1.8} />
                {profile.linkedin.label}
              </a>
              <a
                href={profile.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <Icon name="github" size={14} strokeWidth={1.9} />
                {profile.github.handle}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.role}>{profile.role}</div>

        <Terminal />

        <h1 className={styles.headline}>
          {headline.lead}
          <span className={styles.highlight}>{headline.highlight}</span>
          {headline.tail}
        </h1>
        <div className={styles.actions}>
          <a href="#work" className={styles.primaryButton}>
            $ ./view-work
          </a>
          <a href="#contact" className={styles.secondaryButton}>
            $ ./contact
          </a>
        </div>
      </div>

      <div className={styles.photo}>
        <HeroPhoto />
      </div>
    </section>
  );
}
