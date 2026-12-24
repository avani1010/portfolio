/** Geometry of the coffee inside the 52×52 cup SVG (see ScrollCup.jsx). */
export const CUP_TOP = 12;
export const CUP_FULL = 27;

/** 0 at the top of the page → 1 at the very bottom. */
export function getScrollFraction() {
  const doc = document.documentElement;
  const se = document.scrollingElement || doc;
  const top = se.scrollTop || window.pageYOffset || 0;
  const max = (se.scrollHeight || doc.scrollHeight) - (se.clientHeight || window.innerHeight);
  return max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
}

/**
 * The cup drains on an eased curve so it stays visibly full through most of
 * the page and only empties in the final stretch (a linear fraction looks
 * empty early because the cup narrows into a rounded bowl at the bottom).
 */
export function getCupLevel(frac) {
  const cupFrac = frac * frac;
  return {
    cupFrac,
    // full at top (frac 0), drains to empty only at the very bottom (frac 1)
    coffeeY: (CUP_TOP + cupFrac * CUP_FULL).toFixed(2),
    coffeeHeight: ((1 - cupFrac) * CUP_FULL).toFixed(2),
    // steam fades out as the cup drains (gone only when fully at the bottom)
    vaporOpacity: Math.max(0, 1 - cupFrac).toFixed(2),
  };
}
