import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import c from './src/weddingConfig.js';

const title = `${c.bride} & ${c.groom} | Wedding Invitation`;

// ---- WhatsApp / Open Graph link preview (ported from wedding-invitation-2) ----
const share = c.share || {};
const firstName = (n) => String(n).split(' ')[0];

// Live site address: VITE_SITE_URL > Vercel's deployment URL > share.siteUrl in weddingConfig.
function resolveSiteUrl() {
  const explicit = process.env.VITE_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');
  const vercelHost =
    process.env.VERCEL_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost.replace(/\/+$/, '')}`;
  return String(share.siteUrl || '').trim().replace(/\/+$/, '');
}

const description =
  share.description ||
  `Together with their families, ${firstName(c.bride)} & ${firstName(c.groom)} warmly invite you to celebrate their wedding · ${c.dateText}.`;

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function socialTags() {
  const siteUrl = resolveSiteUrl();
  const imageFile = share.image ? path.resolve('public', share.image) : '';
  const hasImage = Boolean(imageFile && fs.existsSync(imageFile));
  // WhatsApp only fetches the preview image from an absolute https:// URL
  const imageUrl = siteUrl && hasImage ? `${siteUrl}/${share.image.replace(/^\/+/, '')}` : '';
  const alt = share.imageAlt || title;

  const tags = [
    ['property', 'og:type', 'website'],
    ['property', 'og:locale', 'en_IN'],
    ['property', 'og:site_name', `${firstName(c.bride)} & ${firstName(c.groom)} Wedding Invite`],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    siteUrl && ['property', 'og:url', `${siteUrl}/`],
    imageUrl && ['property', 'og:image', imageUrl],
    imageUrl && ['property', 'og:image:secure_url', imageUrl],
    imageUrl && ['property', 'og:image:type', /\.png$/i.test(imageUrl) ? 'image/png' : 'image/jpeg'],
    imageUrl && ['property', 'og:image:width', '1200'],
    imageUrl && ['property', 'og:image:height', '630'],
    imageUrl && ['property', 'og:image:alt', alt],
    ['name', 'twitter:card', imageUrl ? 'summary_large_image' : 'summary'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    imageUrl && ['name', 'twitter:image', imageUrl],
    imageUrl && ['name', 'twitter:image:alt', alt],
  ].filter(Boolean);

  const lines = tags.map(([attr, key, value]) => `<meta ${attr}="${key}" content="${esc(value)}">`);
  if (siteUrl) lines.unshift(`<link rel="canonical" href="${esc(siteUrl)}/">`);
  return lines.join('\n');
}

export default defineConfig({
  base: './',
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: false,
  },
  preview: {
    host: 'localhost',
    port: 4173,
  },
  plugins: [
    react(),
    {
      name: 'meta',
      transformIndexHtml: (html) =>
        html
          .replaceAll('%TITLE%', title.replace(/</g, '&lt;'))
          .replaceAll('%DESC%', esc(description))
          .replace('%SOCIAL%', socialTags()),
    },
  ],
});
