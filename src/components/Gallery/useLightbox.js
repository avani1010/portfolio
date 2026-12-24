import { createContext, useContext } from 'react';

export const LightboxContext = createContext(() => {});

/** Returns `open(items, index)` for the page-wide lightbox. */
export const useLightbox = () => useContext(LightboxContext);
