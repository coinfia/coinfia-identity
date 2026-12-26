export default {
	lang: 'en-US',
	title: 'Coinfia Identity',
	description: 'Download Coinfia logos, icons and favicons.',
	head: [['link', { rel: 'icon', href: '/coinfia/favicons/icon-32x32.png' }]],
	// Serve every download as a real file instead of inlining small ones as data: URLs
	vite: { build: { assetsInlineLimit: 0 } },
	themeConfig: {
		socialLinks: [{ icon: 'github', link: 'https://github.com/coinfia/coinfia-identity' }],
		footer: {
			copyright: 'Copyright © 2026 Coinfia',
		},
	},
};
