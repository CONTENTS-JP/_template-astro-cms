import { defineConfig } from 'astro/config';

export default defineConfig({
  // Cloudflare Pages向けにSSGモードで出力
  output: 'static',
});
