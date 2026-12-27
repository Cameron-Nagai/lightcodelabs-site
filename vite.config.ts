import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { rentalMetadata, siteUrl } from './rentalMetadata';
import { deliveryTerms, startingPrice, voidPackages, voidPath } from './src/sound';

function rentalPages(): Plugin {
  return {
    name: 'rental-pages',
    // Keep the crawlable HTML, package cards and quote form on the same rates.
    transformIndexHtml(html, ctx) {
      return {
        html: html
          .replaceAll('{{voidPrice}}', startingPrice(voidPackages[0]))
          .replaceAll('{{voidDelivery}}', deliveryTerms(voidPackages[0])),
        tags: rentalMetadata(ctx.path.startsWith(voidPath)).map(block => ({
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(block, null, 2)
        }))
      };
    },
    generateBundle() {
      const today = new Date().toISOString().split('T')[0];
      const entries = ['/', voidPath].map(route => `  <url>
    <loc>${siteUrl}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>`).join('\n');
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  base: '/', // Custom domain
  plugins: [react(), rentalPages()],
  build: {
    outDir: 'docs', // Build directly to docs for GitHub Pages
    rollupOptions: { input: ['index.html', `${voidPath.slice(1)}index.html`] },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});