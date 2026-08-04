<script lang="ts">
	import { page } from '$app/stores';

	let id = $derived($page.url.searchParams.get('id') || '');
	let title = $derived(id.charAt(0).toUpperCase() + id.slice(1));
</script>

<div class="flex h-full items-center justify-center p-10">
	<div class="max-w-[420px] text-center">
		<div
			class="mx-auto mb-[18px] flex h-16 w-16 items-center justify-center rounded-[18px] border border-[#EAEBF3] bg-white text-pink"
		>
			<svg
				width="30"
				height="30"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.6"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<circle cx="12" cy="12" r="9" />
				<path d="M12 7v5l3 2" />
			</svg>
		</div>
		<h2 class="m-0 mb-2 text-xl font-bold">{title}</h2>
		<p class="m-0 mb-5 text-sm leading-relaxed text-[#5A5F72]">
			This module is part of the full XIFI platform. In this prototype the built screens are
			Overview, Live Operations, the Session Workspace, CRM & Tickets, Personas and Knowledge.
		</p>
		<a
			href="/live"
			class="inline-block cursor-pointer rounded-[9px] border-none bg-ink px-4 py-[9px] text-[13px] font-semibold text-white no-underline"
		>
			Open a live session
		</a>
	</div>
</div>
