<script lang="ts">
	import { Tooltip } from 'bits-ui';
	import { globalState } from '$lib/data.svelte';
</script>

<header
	class="flex h-[60px] shrink-0 items-center gap-2 sm:gap-4 border-b border-black/5 bg-white/40 px-[14px] sm:px-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-[30px]"
>
	<!-- Mobile Menu Toggle -->
	<button
		class="md:hidden flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-lg border border-black/10 bg-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors hover:bg-white/60"
		onclick={() => (globalState.mobileSidebarOpen = !globalState.mobileSidebarOpen)}
	>
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5A5F72" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
	</button>

	<div
		class="hidden sm:flex cursor-pointer items-center gap-[9px] rounded-lg border border-black/10 bg-white/40 px-3 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors hover:bg-white/60"
	>
		<div class="h-2 w-2 rounded-[3px] bg-pink"></div>
		<span class="text-[13.5px] font-semibold text-ink">Acme Support</span>
		<svg
			width="15"
			height="15"
			viewBox="0 0 24 24"
			fill="none"
			stroke="#8A8FA3"
			stroke-width="2"
			stroke-linecap="round"
		>
			<path d="M6 9l6 6 6-6" />
		</svg>
	</div>

	<div
		class="flex max-w-[440px] flex-1 items-center gap-[9px] rounded-[10px] border border-black/5 bg-black/5 px-[13px] py-2 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]"
	>
		<svg
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="#9296AB"
			stroke-width="2"
			stroke-linecap="round"
		>
			<circle cx="11" cy="11" r="7" />
			<path d="M21 21l-4-4" />
		</svg>
		<input
			type="text"
			placeholder="Search sessions, customers, tickets, knowledge…"
			class="w-full border-none bg-transparent font-sans text-[13.5px] text-ink outline-none placeholder:text-[#9296AB]"
		/>
		<span
			class="rounded-[5px] border border-black/10 bg-white/50 px-1.5 py-[1px] font-sans text-[11px] text-[#9296AB]"
			>⌥K</span
		>
	</div>

	<div class="ml-auto flex items-center gap-1.5">
		<div
			class="flex items-center gap-[7px] rounded-lg bg-green/10 px-[11px] py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
		>
			<span class="h-2 w-2 animate-[livepulse_2s_infinite] rounded-full bg-green"></span>
			<span class="text-[12.5px] font-semibold text-[#0f8a51]">All systems live</span>
		</div>
		<Tooltip.Root>
			<Tooltip.Trigger
				class="relative flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-lg border border-black/10 bg-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors hover:bg-white/60"
				aria-label="Notifications"
			>
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#5A5F72"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
					<path d="M10.3 20a2 2 0 0 0 3.4 0" />
				</svg>
				<span
					class="absolute top-[6px] right-[7px] h-[7px] w-[7px] rounded-full border-2 border-white/80 bg-coral"
				></span>
			</Tooltip.Trigger>
			<Tooltip.Content class="z-50 rounded-md bg-black px-3 py-1.5 text-xs text-white shadow-md">
				Notifications
				<Tooltip.Arrow class="fill-black" />
			</Tooltip.Content>
		</Tooltip.Root>
	</div>
</header>
