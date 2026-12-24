import { useEffect, useRef } from 'react';
import { CUP_FULL, CUP_TOP, getCupLevel, getScrollFraction } from './cupMath';
import styles from './ScrollCup.module.css';

const CUP_PATH = 'M10 12 h26 v13 a11 11 0 0 1 -11 11 h-4 a11 11 0 0 1 -11 -11 z';

/**
 * Scroll progress indicator: a coffee cup that rides down a rail, draining as
 * you scroll, with steam that fades once the cup is (nearly) empty.
 *
 * Updates are applied directly to the DOM inside a rAF-throttled scroll
 * handler, so scrolling never triggers React re-renders.
 */
export default function ScrollCup() {
  const fillRef = useRef(null);
  const cupRef = useRef(null);
  const coffeeRef = useRef(null);
  const vaporRef = useRef(null);

  useEffect(() => {
    const fill = fillRef.current;
    const cupMove = cupRef.current;
    const coffee = coffeeRef.current;
    const vapor = vaporRef.current;

    const update = () => {
      const frac = getScrollFraction();
      const { coffeeY, coffeeHeight, vaporOpacity } = getCupLevel(frac);

      fill.style.height = frac * 100 + '%';
      coffee.setAttribute('y', coffeeY);
      coffee.setAttribute('height', coffeeHeight);

      // ride the tip of the fill: from top of track to bottom as we scroll
      const trackHeight = fill.parentElement.clientHeight;
      const y = frac * (trackHeight - cupMove.offsetHeight);
      cupMove.style.top = y.toFixed(1) + 'px';

      vapor.style.opacity = vaporOpacity;
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    // capture phase catches scroll from window OR a nested scroll container
    document.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className={styles.indicator} aria-hidden="true">
      <div className={styles.rail}>
        <div ref={fillRef} className={styles.fill}></div>
      </div>
      <div ref={cupRef} className={styles.cup}>
        <div ref={vaporRef} className={styles.vapor}>
          <span className={`${styles.wisp} ${styles.wisp1}`}></span>
          <span className={`${styles.wisp} ${styles.wisp2}`}></span>
          <span className={`${styles.wisp} ${styles.wisp3}`}></span>
        </div>
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none" className={styles.mug}>
          <defs>
            <clipPath id="av-cup-clip">
              <path d={CUP_PATH}></path>
            </clipPath>
          </defs>
          {/* the coffee — its y/height are driven by scroll position */}
          <rect
            ref={coffeeRef}
            x="10"
            y={CUP_TOP}
            width="26"
            height={CUP_FULL}
            fill="#B26D3B"
            clipPath="url(#av-cup-clip)"
          ></rect>
          <path d={CUP_PATH} stroke="#E9F95B" strokeWidth="2" strokeLinejoin="round"></path>
          <path
            d="M36 15 h5 a5 5 0 0 1 0 12 h-5"
            stroke="#E9F95B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <path d="M8 46 h30" stroke="#CDBBFF00" strokeWidth="2" strokeLinecap="round"></path>
        </svg>
      </div>
    </div>
  );
}
