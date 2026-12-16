import {defineConfig} from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://growwithovro.vercel.app',integrations:[sitemap()]});
