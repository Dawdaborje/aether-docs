import adapter from '@sveltejs/adapter-static'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import { defaultTheme } from '@sveltepress/theme-default'
import { sveltepress } from '@sveltepress/vite'
import { defineConfig } from 'vite'

const config = defineConfig({
	plugins: [
		sveltepress({
			theme: defaultTheme({
				navbar: [
					// Add your navbar configs here
				],
				sidebar: {
					// Add your sidebar configs here
				},
				github: 'https://github.com/Dawdaborje/aether',
				logo: '/logo.svg',
				themeColor: {
					light: '#ffffff',
					dark: '#1b2a4a',
					primary: '#4aa8ff',
					primaryDeep: '#2b8cf0',
					hover: '#2b8cf0',
					gradient: {
						start: '#4aa8ff',
						end: '#1d6fd8',
					},
				},
			}),
			siteConfig: {
				title: 'Aether',
				description: 'A plugin-driven business suite framework: a Rust kernel runs sandboxed plugins over SurrealDB, and plugins describe their own pages in XML.',
			},
			// SvelteKit config (SvelteKit 3 no longer reads svelte.config.js).
			// Sveltepress adds the '.md' extension for you.
			svelteKitOptions: {
				preprocess: [vitePreprocess()],
				adapter: adapter({
					pages: 'dist',
				}),
			},
		}),
	],
})

export default config
