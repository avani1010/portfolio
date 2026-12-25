import { useRef, useState } from 'react';
import Icon from '../icons/Icon';
import { useLightbox } from './useLightbox';
import styles from './ProjectGallery.module.css';

function YouTubeLogo() {
  return (
    <svg width="20" height="14" viewBox="0 0 28 20" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="26" height="18" rx="5" fill="#FF0000"></rect>
      <path d="M11.5 6 L11.5 14 L18 10 Z" fill="#fff"></path>
    </svg>
  );
}

/**
 * Main screenshot + thumbnail strip. Clicking the main image or a thumbnail
 * opens the shared lightbox.
 * Hovering the gallery prefetches its full-size lightbox images.
 * @param {{ items: {src: string, thumb?: string, full?: string, caption?: string}[], videoUrl?: string }} gallery
 */
export default function ProjectGallery({ gallery }) {
  const { items, videoUrl } = gallery;
  const [current, setCurrent] = useState(0);
  const openLightbox = useLightbox();
  const prefetched = useRef(false);

  const prefetchFull = () => {
    if (prefetched.current) return;
    prefetched.current = true;
    items.forEach((item) => {
      if (item.full) new Image().src = item.full;
    });
  };

  return (
    <div className={styles.host}>
      <div className={styles.element}>
        <div className={styles.wrap} onPointerEnter={prefetchFull}>
          <div className={styles.main} onClick={() => openLightbox(items, current)}>
            <img
              className={styles.mainImage}
              alt=""
              src={items[current].src}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.expand}>
              <Icon name="search" size={12} strokeWidth={2.4} />
              Expand
            </div>
            {videoUrl && (
              <a
                className={styles.ytLink}
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <YouTubeLogo />
                <span>Watch demo</span>
              </a>
            )}
          </div>
          <div className={styles.strip}>
            {items.map((item, i) => (
              <button
                key={item.src}
                type="button"
                aria-label={item.caption ? `View: ${item.caption}` : `View screenshot ${i + 1}`}
                className={`${styles.thumb} ${i === current ? styles.active : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                  openLightbox(items, i);
                }}
              >
                <img src={item.thumb ?? item.src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
