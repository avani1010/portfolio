import { navLinks } from '../../data/navigation';
import { profile } from '../../data/profile';
import styles from './Nav.module.css';

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <a href="#home" className={styles.brand}>
        {profile.brand}
      </a>
      <div className={styles.links}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className={styles.link}>
            {link.label}
          </a>
        ))}
        <a href="#contact" className={styles.cta}>
          <span className={styles.ctaDot}></span>
          {profile.availability}
        </a>
      </div>
    </nav>
  );
}
