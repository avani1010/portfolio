import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

/** Emits robots.txt and sitemap.xml pointing at the public site URL. */
function seoFiles(siteUrl) {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          `  <url><loc>${siteUrl}</loc><lastmod>${today}</lastmod></url>\n` +
          '</urlset>\n',
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.VITE_SITE_URL.replace(/\/?$/, '/');

  return {
    plugins: [react(), imagetools(), seoFiles(siteUrl)],
    // Relative asset URLs: works on the GitHub Pages project URL
    // (/avani.github.io/), a user site, or a custom domain without changes.
    base: './',
    build: {
      outDir: 'dist',
      // Keep screenshots/fonts as real files instead of inlining them as base64.
      assetsInlineLimit: 0,
    },
  };
});
