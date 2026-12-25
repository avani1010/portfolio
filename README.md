# avani.github.io

Personal portfolio of **Avani Bhardwaj**, AI Software Engineer, built with **React 18 + Vite**.

The site was first designed in Claude Design and exported as a single 7 MB self-unpacking
`index.html`. This repository is a modular port of that export. The port was verified
pixel-identical to the original before these deliberate improvements were made: self-hosted
Playfair Display and Lora, working hover states, a first-visit-only splash screen, SEO and
link-preview metadata, and removal of an unused font.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
npm run format    # Prettier
```

Requires Node 18.18+ (CI uses Node 20).

## Project structure

```
index.html                    HTML shell (title / meta), mounts #root
src/
  main.jsx                    entry: global styles + <App />
  App.jsx                     page composition (section order lives here)
  data/                       ✏️  ALL CONTENT — edit these to update the site
    profile.js                name, role, email, links, about copy
    navigation.js             top-nav links
    terminal.js               hero terminal script + typing speed, footer message
    journey.js                timeline entries, work experience, education
    projects.js               projects, tags, bullets, stack, gallery screenshots
    screenshots.js            shot() helper: builds card / thumb / lightbox WebP sizes
    skills.js                 toolkit groups and chips (with logos)
    contact.js                contact panel copy + cards
  components/
    Background/               fixed sky, aurora blobs, edge vignette
    Splash/                   "booting portfolio" intro overlay
    ScrollCup/                ☕ coffee-cup scroll indicator (+ cupMath.js)
    Nav/                      sticky top navigation
    Hero/                     hero, animated name, terminal, portrait
    About/
    Journey/                  timeline + sticky experience/education sidebar
    Work/                     project list and cards
    Gallery/                  screenshot gallery + shared lightbox
    Skills/
    Contact/                  contact panel + typing footer
    common/WindowChrome.jsx   macOS-style title bar
    icons/Icon.jsx            line icons (single source of SVG paths)
  styles/
    tokens.css                colour + font design tokens (CSS variables)
    animations.css            global @keyframes (av*)
    global.css                reset, page rules, scroll-reveal, print
    fonts.css                 self-hosted @font-face rules
  assets/
    fonts/                    Space Grotesk, Space Mono, JetBrains Mono, Playfair, Lora
    images/                   portrait + project screenshots (full-size PNG sources)
    icons/                    technology logos used in the toolkit
```

Every component has a `Component.jsx` and a co-located `Component.module.css` (CSS Modules, so
class names never clash).

## Common edits

| I want to…                         | Edit                                                                                                                       |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Change text, links, email          | `src/data/*.js`                                                                                                            |
| Add a project                      | append to `src/data/projects.js`, add PNGs to `src/assets/images/projects/`, list them with `shot('file-name', 'caption')` |
| Add a skill chip                   | `src/data/skills.js` (optional logo in `src/assets/icons/`)                                                                |
| Add / reorder a timeline entry     | `src/data/journey.js`                                                                                                      |
| Change the portrait                | replace `src/assets/images/avani-portrait.png`                                                                             |
| Change the terminal lines or speed | `src/data/terminal.js`                                                                                                     |
| Change brand colours / fonts       | `src/styles/tokens.css`                                                                                                    |
| Reorder or remove sections         | `src/App.jsx`                                                                                                              |

### Notes for editing styles

- **Keyframes are global.** CSS Modules scope animation names, so reference the shared keyframes
  from a module with `global()`:

  ```css
  animation: global(avTwinkle) 2.2s ease-in-out infinite;
  ```

- **Fonts.** Everything is self-hosted from `src/assets/fonts` (Space Grotesk, Space Mono,
  JetBrains Mono, Playfair Display, Lora). No requests go to Google at runtime.

## Images

Keep full-size PNGs in `src/assets/images/`. At build time
[vite-imagetools](https://github.com/JonasKruckenberg/imagetools) resizes them and converts
them to WebP, so the originals are never shipped:

| Image               | Shipped as                          | Loaded                        |
| ------------------- | ----------------------------------- | ----------------------------- |
| Portrait            | 640px wide WebP (~48 KB)            | immediately, high priority    |
| Project card image  | 720px tall WebP (~20–55 KB)         | lazily, as you scroll near it |
| Gallery thumbnail   | 72px tall WebP (<1 KB)              | lazily                        |
| Lightbox screenshot | up to 1920px wide WebP (~65–125 KB) | when you hover a gallery      |

Sizes are set in `src/data/screenshots.js` and `src/components/Hero/HeroPhoto.jsx`.
This took the first page load from about 5.3 MB to about 0.5 MB.

## Splash screen

The "booting portfolio" splash plays only on a visitor's **first visit**, tracked with the
`av-intro-seen` key in `localStorage`. A small script in `index.html` runs before the first
paint, so returning visitors never see a flash of it. On repeat visits the hero name and
portrait animate in straight away (`--intro-delay` / `--photo-delay` in `tokens.css`).

To see the splash again, add `?splash` to the URL, or clear the site's storage.

## SEO & sharing

- `index.html` holds the title, description, canonical URL, Open Graph and Twitter card tags,
  and JSON-LD `Person` structured data.
- `public/og-image.jpg` (1200×630) is the preview image shown when the link is shared.
- `public/favicon.svg`, `favicon-32.png` and `apple-touch-icon.png` are the site icons.
- `robots.txt` and `sitemap.xml` are generated at build time (see `vite.config.js`).
- The site URL used in all of the above comes from **`VITE_SITE_URL` in `.env`**. Change it
  there if you move to a custom domain (keep the trailing slash).

## Coffee-cup scroll indicator

`src/components/ScrollCup/` works like this:

- the rail fills from top to bottom as you scroll;
- the cup rides the tip of the fill;
- the coffee drains on an eased curve (`frac²`), so it stays visibly full for most of the page;
- the steam (three "wisps") fades out as the cup empties and is gone at the very bottom.

The maths is in `cupMath.js`. Updates are applied directly to the DOM in a
`requestAnimationFrame`-throttled scroll handler, so scrolling never re-renders React.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` lints, builds and publishes `dist/` on every push to `main`.

The site will be served at **https://avani1010.github.io/avani.github.io/**. Assets use
relative paths (`base: './'`), so the same build also works on a custom domain.

**One-time setup:** in the repository go to **Settings → Pages → Build and deployment →
Source** and select **GitHub Actions**. Do this before merging into `main`: the old setup
("Deploy from a branch") would serve the un-built `index.html` from the repo root, and that
file needs the build step.
