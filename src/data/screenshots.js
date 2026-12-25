/**
 * Project screenshots, resized and converted to WebP at build time
 * (vite-imagetools). Drop full-size PNGs into src/assets/images/projects and
 * reference them with shot(); the originals stay untouched in the repo.
 *
 * Three sizes are produced per screenshot:
 *   src   — card image (shown ~300×330 with object-fit: cover; 720px tall = 2× retina + hover zoom)
 *   thumb — strip thumbnail (shown 46×32)
 *   full  — lightbox image (fits inside 94vw × 80vh), only fetched when the lightbox opens
 */
const card = import.meta.glob('../assets/images/projects/*.png', {
  eager: true,
  import: 'default',
  query: '?h=720&format=webp&quality=80&withoutEnlargement',
});
const thumb = import.meta.glob('../assets/images/projects/*.png', {
  eager: true,
  import: 'default',
  query: '?h=72&format=webp&quality=70&withoutEnlargement',
});
const full = import.meta.glob('../assets/images/projects/*.png', {
  eager: true,
  import: 'default',
  query: '?w=1920&format=webp&quality=85&withoutEnlargement',
});

/**
 * @param {string} name file name in src/assets/images/projects, without ".png"
 * @param {string} [caption]
 * @returns {{ src: string, thumb: string, full: string, caption?: string }}
 */
export function shot(name, caption) {
  const key = `../assets/images/projects/${name}.png`;
  if (!card[key]) throw new Error(`Screenshot not found: src/assets/images/projects/${name}.png`);
  return { src: card[key], thumb: thumb[key], full: full[key], caption };
}
