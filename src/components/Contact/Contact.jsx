import { contactIntro, contactLinks } from '../../data/contact';
import Icon from '../icons/Icon';
import WindowChrome from '../common/WindowChrome';
import Footer from './Footer';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" data-reveal="" className={styles.contact}>
      <div className={styles.panel}>
        <WindowChrome title={contactIntro.windowTitle} padding="12px 18px" titleColor="#CCBAFF" />
        <div className={styles.body}>
          <div className={styles.command}>
            <span className={styles.dollar}>$</span>
            {` ${contactIntro.command}`}
          </div>
          <h2 className={styles.title}>{contactIntro.title}</h2>
          <p className={styles.text}>{contactIntro.body}</p>
          <div className={styles.links}>
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={styles.link}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className={styles.linkIcon}>
                  <Icon name={link.icon} size={20} strokeWidth={link.strokeWidth} />
                </span>
                <span>
                  <span className={styles.linkLabel}>{link.label}</span>
                  <span className={styles.linkValue}>{link.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
