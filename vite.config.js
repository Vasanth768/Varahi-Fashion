import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function seoDomainPlugin(siteUrl, gscCode) {
  const normalizedUrl = (siteUrl || 'https://varahi-fashion.netlify.app').replace(/\/+$/, '');
  return {
    name: 'varahi-seo-domain',
    transformIndexHtml(html) {
      let out = html.replaceAll('https://varahi-fashion.netlify.app', normalizedUrl);
      if (gscCode) {
        out = out.replace(
          '<!-- <meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" /> -->',
          `<meta name="google-site-verification" content="${gscCode}" />`
        );
      }
      return out;
    },
    closeBundle() {
      const distDir = path.resolve('dist');
      for (const fileName of ['robots.txt', 'sitemap.xml']) {
        const target = path.join(distDir, fileName);
        if (fs.existsSync(target)) {
          const content = fs.readFileSync(target, 'utf8');
          fs.writeFileSync(
            target,
            content.replaceAll('https://varahi-fashion.netlify.app', normalizedUrl),
            'utf8'
          );
        }
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.VITE_SITE_URL?.trim() || 'https://varahi-fashion.netlify.app';
  const gscCode = env.VITE_GSC_VERIFICATION?.trim() || '';

  return {
    plugins: [react(), tailwindcss(), seoDomainPlugin(siteUrl, gscCode)],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-motion': ['framer-motion'],
            'vendor-supabase': ['@supabase/supabase-js'],
          },
        },
      },
    },
  };
});
