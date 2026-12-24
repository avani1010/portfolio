import { useCallback, useEffect, useRef, useState } from 'react';
import Lightbox from './Lightbox';
import { LightboxContext } from './useLightbox';

/** Time the fade-out runs before the overlay is hidden (ms). */
const CLOSE_DELAY_MS = 260;

/**
 * Owns the single lightbox instance and exposes `open()` to galleries.
 * State: hidden → shown (display:flex) → on (faded in) → shown → hidden.
 */
export function LightboxProvider({ children }) {
  const [state, setState] = useState({ shown: false, on: false, items: [], index: 0 });
  const closeTimer = useRef(null);

  const open = useCallback((items, index) => {
    clearTimeout(closeTimer.current);
    setState({ shown: true, on: false, items, index });
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => setState((s) => ({ ...s, on: true })));
  }, []);

  const close = useCallback(() => {
    setState((s) => ({ ...s, on: false }));
    document.documentElement.style.overflow = '';
    closeTimer.current = setTimeout(() => {
      setState((s) => ({ ...s, shown: false, items: [] }));
    }, CLOSE_DELAY_MS);
  }, []);

  const step = useCallback((delta) => {
    setState((s) => ({ ...s, index: (s.index + delta + s.items.length) % s.items.length }));
  }, []);

  useEffect(() => {
    if (!state.shown) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [state.shown, close, step]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <Lightbox {...state} onClose={close} onStep={step} />
    </LightboxContext.Provider>
  );
}
