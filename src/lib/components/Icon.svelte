<script lang="ts">
	let {
		name,
		size = 18,
		color = 'currentColor',
		class: className = ''
	} = $props<{
		name: string;
		size?: number;
		color?: string;
		class?: string;
	}>();

	const ICONS: Record<string, string> = {
		overview:
			'<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/>',
		live: '<path d="M3 12h3.5l2.2-6 4.4 13 2.4-8.5H21"/>',
		convos: '<path d="M21 14a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"/>',
		calls:
			'<path d="M15.5 3.5A6 6 0 0 1 20.5 8.5M15 7a2.5 2.5 0 0 1 2 2M21 16.5v2.6a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19 19 0 0 1-5.9-5.9 19.5 19.5 0 0 1-3-8.6A2 2 0 0 1 5.4 3H8a2 2 0 0 1 2 1.7c.1.9.4 1.7.7 2.6a2 2 0 0 1-.5 2.1L9.1 10.6a15 15 0 0 0 5.7 5.7l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.7.5 2.6.7A2 2 0 0 1 21 16.5z"/>',
		tickets:
			'<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h15A1.5 1.5 0 0 1 21 8.5v1.8a2 2 0 0 0 0 3.4v1.8A1.5 1.5 0 0 1 19.5 17h-15A1.5 1.5 0 0 1 3 15.5v-1.8a2 2 0 0 0 0-3.4z"/><path d="M13 7v10" stroke-dasharray="1.5 2.5"/>',
		personas:
			'<circle cx="9" cy="8" r="3.3"/><path d="M3.4 19.5a5.6 5.6 0 0 1 11.2 0"/><path d="M16 5.3a3.3 3.3 0 0 1 0 5.4"/><path d="M17.8 14a5.6 5.6 0 0 1 2.8 4"/>',
		copilot:
			'<path d="M12 3l1.7 4.6L18.5 9l-4.8 1.4L12 15l-1.7-4.6L5.5 9l4.8-1.4z"/><path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
		automations: '<path d="M13 2 4.5 13.5H11l-1 8.5L20 10h-6.5z"/>',
		knowledge:
			'<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 18a2 2 0 0 0 2 2h13"/>',
		insights:
			'<path d="M3 20.5h18"/><rect x="4.5" y="11" width="3.2" height="7" rx="1"/><rect x="10.4" y="5.5" width="3.2" height="12.5" rx="1"/><rect x="16.3" y="13.5" width="3.2" height="4.5" rx="1"/>',
		analytics: '<path d="M3 16l5.5-5.5 3.5 3.5L21 5"/><path d="M21 10V5h-5"/>',
		quality:
			'<path d="M12 3l7 2.6v5.4c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V5.6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
		integrations:
			'<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><path d="M16.5 13.8v5.4M13.8 16.5h5.4"/>',
		billing:
			'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M6 15h4"/>',
		health: '<path d="M3.5 12h3l2-5 3 9 2-4h6.5"/>',
		developers: '<path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4M13.5 5l-3 14"/>',
		settings:
			'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M4.6 4.6l1.9 1.9M17.5 17.5l1.9 1.9M2.5 12h2.6M18.9 12h2.6M4.6 19.4l1.9-1.9M17.5 6.5l1.9-1.9"/>'
	};
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke={color}
	stroke-width="1.7"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={className}
>
	{@html ICONS[name] || ''}
</svg>
