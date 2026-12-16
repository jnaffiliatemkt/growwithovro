import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://grow-with-ovro.vercel.app',integrations:[sitemap()]});
