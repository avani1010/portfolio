import { createPortal } from 'react-dom';
import styles from './Lightbox.module.css';

/** Presentational lightbox overlay — state lives in LightboxProvider. */
export default function Lightbox({ shown, on, items, index, onClose, onStep }) {
  const item = items[index];
  const multi = items.length > 1;

  return createPortal(
    <div
      className={`${styles.lightbox} ${on ? styles.on : ''}`}
      style={{ display: shown ? 'flex' : 'none' }}
      role="dialog"
      aria-modal="true"
      aria-hidden={!shown}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.stage}>
        {item && (
          <>
            <img className={styles.shot} src={item.full ?? item.src} alt={item.caption || ''} />
            <div className={styles.caption}>
              <b>{`${index + 1} / ${items.length}`}</b>
              {item.caption ? '  ·  ' + item.caption : ''}
            </div>
          </>
        )}
      </div>
      <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
        ×
      </button>
      <button
        type="button"
        className={`${styles.nav} ${styles.prev}`}
        aria-label="Previous screenshot"
        style={{ display: multi ? 'flex' : 'none' }}
        onClick={(e) => {
          e.stopPropagation();
          onStep(-1);
        }}
      >
        ‹
      </button>
      <button
        type="button"
        className={`${styles.nav} ${styles.next}`}
        aria-label="Next screenshot"
        style={{ display: multi ? 'flex' : 'none' }}
        onClick={(e) => {
          e.stopPropagation();
          onStep(1);
        }}
      >
        ›
      </button>
    </div>,
    document.body,
  );
}
