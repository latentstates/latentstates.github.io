// Rewrites root-relative URLs in dist/ as relative ones, so the built site also
// works from a subfolder, such as a private preview. Not used for the real site.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;

for (const file of await readdir(dist, { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const prefix = '../'.repeat(file.split('/').length - 1) || './';
  const html = await readFile(join(dist, file), 'utf8');
  const relative = html.replace(/\b(href|src|srcset|poster)="([^"]*)"/g, (_, attr, value) => {
    const urls = value.split(', ').map((url) => {
      if (!url.startsWith('/') || url.startsWith('//')) return url;
      const [path, hash = ''] = url.slice(1).split('#');
      const page = path === '' || path.endsWith('/') ? `${path}index.html` : path;
      return prefix + page + (hash && `#${hash}`);
    });
    return `${attr}="${urls.join(', ')}"`;
  });
  await writeFile(join(dist, file), relative);
}
