<script lang="ts">
	import './layout.css';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import Toolbar from '$lib/components/Toolbar.svelte';
	import { Tooltip } from 'bits-ui';

	let { children } = $props();
</script>

<Tooltip.Provider>
	<div class="box-border flex h-screen w-full p-0 sm:p-6 lg:p-[4vh]">
		<div
			class="flex h-full w-full overflow-hidden font-sans text-ink sm:rounded-[14px] sm:border sm:border-white/40 sm:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
		>
			<Sidebar />
			<div class="flex min-w-0 flex-1 flex-col bg-white/90 backdrop-blur-3xl">
				<Toolbar />
				<main class="flex-1 overflow-y-auto">
					{@render children()}
				</main>
			</div>
		</div>
	</div>
</Tooltip.Provider>
