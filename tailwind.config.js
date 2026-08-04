export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				ink: '#101239',
				pink: '#D83F9B',
				blue: '#2F63F5',
				violet: '#7552ED',
				coral: '#FF6E73',
				green: '#17B26A',
				amber: '#F5A524',
				red: '#E5484D',
				mut: '#5A5F72',
				faint: '#9296AB',
				bord: '#EAEBF3'
			},
			fontFamily: {
				sans: [
					'-apple-system',
					'BlinkMacSystemFont',
					'"SF Pro Text"',
					'"Segoe UI"',
					'Roboto',
					'Helvetica',
					'Arial',
					'sans-serif'
				],
				mono: [
					'ui-monospace',
					'SFMono-Regular',
					'Menlo',
					'Monaco',
					'Consolas',
					'"Liberation Mono"',
					'"Courier New"',
					'monospace'
				]
			}
		}
	}
};
