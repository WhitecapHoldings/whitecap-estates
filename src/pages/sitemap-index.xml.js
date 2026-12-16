// Lists every static page for search engines. New pages are picked up automatically.
const pages = import.meta.glob('./**/*.astro');
const exclude = ['/thank-you/', '/404/'];

export function GET({ site }) {
  const urls = Object.keys(pages)
    .map(file => file.replace(/^\./, '').replace(/\.astro$/, '').replace(/\/index$/, '') + '/')
    .filter(path => !exclude.includes(path) && !path.includes('['))
    .sort()
    .map(path => `  <url><loc>${new URL(path, site)}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
}
