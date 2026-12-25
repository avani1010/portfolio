import { useEffect, useRef, useState } from 'react';
import { footerMessage } from '../../data/terminal';
import { profile } from '../../data/profile';
import styles from './Footer.module.css';

const CHAR_DELAY_MS = 55;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Footer prompt that types "thanks for scrolling" once it enters view. */
export default function Footer() {
  const messageRef = useRef(null);
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState('idle'); // idle → typing → done

  useEffect(() => {
    const el = messageRef.current;
    let cancelled = false;
    let started = false;

    const type = async () => {
      setPhase('typing');
      for (let i = 0; i <= footerMessage.length; i++) {
        if (cancelled) return;
        setTyped(footerMessage.slice(0, i));
        await sleep(CHAR_DELAY_MS);
      }
      if (!cancelled) setPhase('done');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true;
            type();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  const caretClass = phase === 'done' ? styles.done : phase === 'typing' ? styles.typing : '';

  return (
    <footer className={styles.footer}>
      <span className={styles.prompt}>
        <span className={styles.user}>guest@avani</span>
        <span className={styles.path}>:~$</span>{' '}
        <span ref={messageRef} className={styles.message}>
          {typed}
        </span>
        <span className={`${styles.caret} ${caretClass}`}></span>
      </span>
      <span className={styles.copyright}>{profile.copyright}</span>
    </footer>
  );
}
