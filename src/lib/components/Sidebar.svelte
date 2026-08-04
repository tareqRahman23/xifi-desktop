<script lang="ts">
	import { page } from '$app/stores';
	import Icon from './Icon.svelte';
	import { globalState } from '$lib/data.svelte';

	const navGroups = [
		{
			label: null,
			items: [{ id: 'overview', name: 'Overview', route: '/' }]
		},
		{
			label: 'OPERATIONS',
			items: [
				{ id: 'live', name: 'Live Operations', badge: '87', route: '/live' },
				{ id: 'convos', name: 'Conversations', route: '/convos' },
				{ id: 'calls', name: 'Calls', route: '/calls' },
				{ id: 'tickets', name: 'Tickets', badge: '42', route: '/crm' }
			]
		},
		{
			label: 'AI WORKFORCE',
			items: [
				{ id: 'personas', name: 'Personas', route: '/personas' },
				{ id: 'copilot', name: 'Copilot', route: '/copilot' },
				{ id: 'automations', name: 'Automations', route: '/automations' },
				{ id: 'knowledge', name: 'Knowledge', route: '/knowledge' }
			]
		},
		{
			label: 'INTELLIGENCE',
			items: [
				{ id: 'insights', name: 'Insights', route: '/insights' },
				{ id: 'analytics', name: 'Analytics', route: '/analytics' },
				{ id: 'quality', name: 'Quality', route: '/quality' }
			]
		},
		{
			label: 'PLATFORM',
			items: [
				{ id: 'integrations', name: 'Integrations', route: '/integrations' },
				{ id: 'billing', name: 'Usage & Billing', route: '/billing' },
				{ id: 'health', name: 'Platform Health', route: '/health' },
				{ id: 'developers', name: 'Developers', route: '/developers' },
				{ id: 'settings', name: 'Settings', route: '/settings' }
			]
		}
	];

	let currentPath = $derived($page.url.pathname);
</script>

<!-- Mobile Overlay -->
{#if globalState.mobileSidebarOpen}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity md:hidden"
		onclick={() => (globalState.mobileSidebarOpen = false)}
	></div>
{/if}

<aside
	class="fixed inset-y-0 left-0 z-50 flex w-[246px] shrink-0 flex-col border-r border-black/20 bg-black/40 text-[#b0b5d1] shadow-[inset_-1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-[40px] transition-transform duration-300 md:relative md:translate-x-0 {globalState.mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}"
>
	<div class="flex items-center gap-[11px] px-5 pt-[18px] pb-4">
		<div
			class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EC5BAE] to-[#C0338A] shadow-[0_6px_16px_-4px_rgba(216,63,155,0.6)]"
		>
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
				<path d="M6 5.5 L14.5 18.5" stroke="#fff" stroke-width="3.4" stroke-linecap="round" />
				<path
					d="M17 5.5 C 12 11 10 14 7.5 18.5"
					stroke="#fff"
					stroke-width="3.4"
					stroke-linecap="round"
				/>
			</svg>
		</div>
		<div class="text-[19px] font-bold tracking-[1.5px] text-white/90 drop-shadow-sm">XIFI</div>
		<div
			class="ml-auto rounded-md border border-white/10 bg-black/20 px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.5px] text-white/60"
		>
			v2.4
		</div>
	</div>

	<nav class="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 pb-4">
		{#each navGroups as group}
			{#if group.label}
				<div class="px-3 pt-3.5 pb-1.5 text-[10px] font-bold tracking-[1.3px] text-[#565c85]">
					{group.label}
				</div>
			{/if}

			{#each group.items as item}
				{@const isActive =
					currentPath === item.route || (currentPath.startsWith(item.route) && item.route !== '/')}
				<a
					href={item.route}
					onclick={() => (globalState.mobileSidebarOpen = false)}
					class="relative flex cursor-pointer items-center gap-[11px] rounded-lg px-3 py-[7px] text-[13.5px] transition-all duration-300 {isActive
						? 'border border-white/10 bg-white/10 font-semibold text-white shadow-[0_0_15px_rgba(255,255,255,0.15)] backdrop-blur-md'
						: 'border border-transparent bg-transparent font-medium text-white/70 hover:bg-white/5'}"
				>
					{#if isActive}
						<div class="absolute top-2 bottom-2 -left-3 w-[3px] rounded-r-[3px] bg-pink"></div>
					{/if}
					<span class="flex"><Icon name={item.id} /></span>
					<span>{item.name}</span>
					{#if 'badge' in item && item.badge}
						<span
							class="ml-auto rounded-full bg-blue px-[7px] py-[1px] text-[10.5px] font-bold text-white"
						>
							{item.badge}
						</span>
					{/if}
				</a>
			{/each}
		{/each}
	</nav>

	<div class="flex items-center gap-2.5 border-t border-[#21254a] p-3">
		<div
			class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet to-blue text-xs font-bold text-white"
		>
			SW
		</div>
		<div class="min-w-0 leading-tight">
			<div class="text-[13px] font-semibold text-[#eef0fa]">Sarah Whitfield</div>
			<div class="text-[11px] text-[#6f76a0]">Supervisor</div>
		</div>
		<svg
			class="ml-auto"
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="#6f76a0"
			stroke-width="2"
			stroke-linecap="round"
		>
			<path d="M6 9l6 6 6-6" />
		</svg>
	</div>
</aside>
