import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import worksImages from './vite-plugins/worksImages.js';

export default defineConfig({
	plugins: [worksImages(), sveltekit()]
});
