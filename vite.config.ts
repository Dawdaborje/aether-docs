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
					{
						title: 'Guide',
						to: '/guide/introduction/',
					},
					{
						title: 'Architecture',
						to: '/guide/architecture/overview/',
					},
					{
						title: 'Changelog',
						to: '/changelog/',
					},
				],
				sidebar: {
					'/guide/architecture/': [
						{
							title: 'Configuration',
							collapsible: true,
							items: [
								{ title: 'Configure and run Aether', to: '/guide/architecture/running/' },
								{ title: 'Database', to: '/guide/architecture/database/' },
								{ title: 'Settings', to: '/guide/architecture/settings/' },
								{ title: 'Themes and navigation', to: '/guide/architecture/themes/' },
								{ title: 'Media storage', to: '/guide/architecture/media/' },
								{ title: 'Scheduler', to: '/guide/architecture/scheduler/' },
								{ title: 'Logging', to: '/guide/architecture/logging/' },
								{ title: 'Localization', to: '/guide/architecture/localization/' },
								{ title: 'Cache', to: '/guide/architecture/cache/' },
							],
						},
						{
							title: 'Architecture',
							collapsible: true,
							items: [
								{ title: 'Overview', to: '/guide/architecture/overview/' },
								{ title: 'Visitors, public pages and the audit trail', to: '/guide/architecture/access/' },
								{ title: 'AI (language models)', to: '/guide/architecture/ai/' },
								{ title: 'Streaming AI results', to: '/guide/architecture/ai-streaming/' },
								{ title: 'API tokens, record API and webhooks', to: '/guide/architecture/api_and_webhooks/' },
								{ title: 'Audit chain: tamper-evident audit', to: '/guide/architecture/audit_chain/' },
								{ title: 'Auth hardening: second factor, passkeys, SAML', to: '/guide/architecture/auth_hardening/' },
								{ title: 'Automation: rules that act, assignment, repeats, notifications, approvals', to: '/guide/architecture/automation/' },
								{ title: 'Build plan: closing what is not built', to: '/guide/architecture/build_plan/' },
								{ title: 'Caching layer (cache::)', to: '/guide/architecture/cache/' },
								{ title: 'Chatter', to: '/guide/architecture/chatter/' },
								{ title: 'Communication: email, SMS and other messages', to: '/guide/architecture/communication/' },
								{ title: 'Customization: theme edits, saved views, overlays and hooks', to: '/guide/architecture/customization/' },
								{ title: 'Database', to: '/guide/architecture/database/' },
								{ title: 'Data isolation', to: '/guide/architecture/data_isolation/' },
								{ title: 'Deduplication: finding records that are the same thing', to: '/guide/architecture/deduplication/' },
								{ title: 'Events between plugins', to: '/guide/architecture/events/' },
								{ title: 'Federation: governed exchange between organizations', to: '/guide/architecture/federation/' },
								{ title: 'Field encryption with customer-held keys', to: '/guide/architecture/field_encryption/' },
								{ title: 'Closing the framework gaps: roadmap', to: '/guide/architecture/gaps_roadmap/' },
								{ title: 'History: versions, point-in-time reads and undo', to: '/guide/architecture/history/' },
								{ title: 'Import and export', to: '/guide/architecture/import_export/' },
								{ title: 'Universal document viewer', to: '/guide/architecture/document_viewer/' },
								{ title: 'Inbound mail', to: '/guide/architecture/inbound_mail/' },
								{ title: 'Realtime: WebSocket, topics and presence', to: '/guide/architecture/realtime/' },
								{ title: 'Custom pages: panes, live data and plugin layouts', to: '/guide/architecture/custom_pages/' },
								{ title: 'Localization (i18n)', to: '/guide/architecture/localization/' },
								{ title: 'Meetings: a built-in video server (SFU)', to: '/guide/architecture/meet_sfu/' },
								{ title: 'Logging', to: '/guide/architecture/logging/' },
								{ title: 'Magic links', to: '/guide/architecture/magic_links/' },
								{ title: 'Mantle', to: '/guide/architecture/mantle/' },
								{ title: 'System health', to: '/guide/architecture/system_health/' },
								{ title: 'Media storage', to: '/guide/architecture/media/' },
								{ title: 'Models', to: '/guide/architecture/models/' },
								{ title: 'Uninstalling plugins and what happens to their data', to: '/guide/architecture/uninstall/' },
								{ title: 'Notifications', to: '/guide/architecture/notifications/' },
								{ title: 'Document parsing (OCR)', to: '/guide/architecture/ocr/' },
								{ title: 'Organizations and the Apps launcher', to: '/guide/architecture/organizations/' },
								{ title: 'Plugin loading', to: '/guide/architecture/plugin_loading/' },
								{ title: 'Document generation', to: '/guide/architecture/document_generation/' },
								{ title: 'Print templates and PDF', to: '/guide/architecture/print/' },
								{ title: 'Queries: filters, counts and aggregates', to: '/guide/architecture/queries/' },
								{ title: 'Record and field rules', to: '/guide/architecture/rules/' },
								{ title: 'Running Aether', to: '/guide/architecture/running/' },
								{ title: 'The scheduler: background jobs and recurring tasks', to: '/guide/architecture/scheduler/' },
								{ title: 'Settings', to: '/guide/architecture/settings/' },
								{ title: 'Sharing records', to: '/guide/architecture/sharing/' },
								{ title: 'Themes, layouts and navigation', to: '/guide/architecture/themes/' },
								{ title: 'Guided tours', to: '/guide/architecture/guided_tours/' },
								{ title: 'Verification: static checks, previews and upgrade safety', to: '/guide/architecture/verification/' },
								{ title: 'Manuals and glossary', to: '/guide/architecture/manuals/' },
								{ title: 'More views and saved reports', to: '/guide/architecture/views_reports/' },
								{ title: 'File watches: telling a plugin that a file arrived', to: '/guide/architecture/watch/' },
								{ title: 'Kernel improvements', to: '/guide/architecture/kernel_improvements/' },
							],
						},
					],
					'/guide/': [
						{
							title: 'Getting Started',
							collapsible: true,
							items: [
								{ title: 'Introduction', to: '/guide/introduction/' },
								{ title: 'What is Aether?', to: '/guide/what-is-aether/' },
								{ title: 'Prerequisites', to: '/guide/prerequisites/' },
								{ title: 'Quick Start', to: '/guide/quick-start/' },
							],
						},
						{
							title: 'Configuration',
							collapsible: true,
							items: [
								{ title: 'Configure and run Aether', to: '/guide/architecture/running/' },
								{ title: 'Database', to: '/guide/architecture/database/' },
								{ title: 'Settings', to: '/guide/architecture/settings/' },
								{ title: 'Themes and navigation', to: '/guide/architecture/themes/' },
								{ title: 'Media storage', to: '/guide/architecture/media/' },
								{ title: 'Scheduler', to: '/guide/architecture/scheduler/' },
								{ title: 'Logging', to: '/guide/architecture/logging/' },
								{ title: 'Localization', to: '/guide/architecture/localization/' },
								{ title: 'Cache', to: '/guide/architecture/cache/' },
							],
						},
						{
							title: 'Core Concepts',
							collapsible: true,
							items: [
								{ title: 'Plugins & Capabilities', to: '/guide/plugins/' },
							],
						},
					],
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
				prerender: {
					handleMissingId: 'warn',
				},
			},
		}),
	],
})

export default config
