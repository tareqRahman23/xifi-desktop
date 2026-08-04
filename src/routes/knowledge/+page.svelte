<script lang="ts">
	import { SOURCES_DATA, DOCS_DATA, COLORS } from '$lib/data.svelte';
	import { Tabs, Dialog } from 'bits-ui';
	import { staggerEntrance, tilt3D } from '$lib/animations';

	const knowStats = [
		{ label: 'Total documents', value: '12,842', color: COLORS.ink },
		{ label: 'Successfully indexed', value: '98.4%', color: COLORS.green },
		{ label: 'Connected sources', value: '6', color: COLORS.blue },
		{ label: 'Failed items', value: '318', color: COLORS.red }
	];

	const knowTabs = ['sources', 'documents'];

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let sources = $derived(
		SOURCES_DATA.map((s) => ({
			name: s[0] as string,
			status: s[1] as string,
			sync: s[2] as string,
			docs: s[3] as string,
			idx: s[4] as string,
			personas: s[5] as string,
			dot: s[6] as string,
			statusStyle: badge(s[6] as string),
			syncing: s[1] === 'Syncing'
		}))
	);

	const dColor = (x: string) =>
		({ Indexed: COLORS.green, Error: COLORS.red, Syncing: COLORS.blue })[x] || COLORS.faint;
	let documents = $derived(
		DOCS_DATA.map((d) => ({
			name: d[0] as string,
			source: d[1] as string,
			status: d[2] as string,
			updated: d[3] as string,
			personas: d[4] as string,
			statusStyle: badge(dColor(d[2] as string))
		}))
	);

	const retrieval = [
		{ name: 'Refund Policy · §4.2', score: '94%' },
		{ name: 'Returns FAQ', score: '87%' },
		{ name: 'Compensation Guidelines', score: '79%' }
	];
</script>

<div class="max-w-[1520px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-5 flex flex-wrap items-end justify-between gap-5">
		<div>
			<h1 class="m-0 mb-1 text-2xl font-bold tracking-[-0.3px]">Knowledge Base</h1>
			<p class="m-0 text-[14px] text-[#5A5F72]">
				12,842 documents · 98.4% indexed · last sync 8 minutes ago
			</p>
		</div>
		<div class="flex gap-2">
			<button
				class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-[14px] py-[9px] text-[13px] font-semibold text-[#3a3f57] hover:bg-gray-50"
				>Upload files</button
			>
			
			<Dialog.Root>
				<Dialog.Trigger
					class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-[14px] py-[9px] text-[13px] font-semibold text-[#3a3f57] hover:bg-gray-50"
				>
					Connect source
				</Dialog.Trigger>
				<Dialog.Portal>
					<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
					<Dialog.Content
						class="fixed top-1/2 left-1/2 z-50 w-full max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
					>
						<Dialog.Title class="mb-1 text-[18px] font-bold tracking-[-0.3px]"
							>Connect Data Source</Dialog.Title
						>
						<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
							Select a platform to automatically sync documents to your knowledge base.
						</Dialog.Description>

						<div class="grid grid-cols-2 gap-3 mb-6">
							<button class="flex items-center gap-3 rounded-[12px] border border-black/10 bg-white/60 p-3 hover:bg-white transition-colors cursor-pointer text-left">
								<div class="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#00363d] text-white font-bold text-lg">Z</div>
								<div>
									<div class="text-[13.5px] font-semibold text-[#3a3f57]">Zendesk</div>
									<div class="text-[11px] text-[#8A8FA3]">Help center articles</div>
								</div>
							</button>
							<button class="flex items-center gap-3 rounded-[12px] border border-black/10 bg-white/60 p-3 hover:bg-white transition-colors cursor-pointer text-left">
								<div class="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#00A1E0] text-white font-bold text-lg">S</div>
								<div>
									<div class="text-[13.5px] font-semibold text-[#3a3f57]">Salesforce</div>
									<div class="text-[11px] text-[#8A8FA3]">Knowledge base</div>
								</div>
							</button>
							<button class="flex items-center gap-3 rounded-[12px] border border-black/10 bg-white/60 p-3 hover:bg-white transition-colors cursor-pointer text-left">
								<div class="flex h-10 w-10 items-center justify-center rounded-[8px] bg-black text-white font-bold text-lg">N</div>
								<div>
									<div class="text-[13.5px] font-semibold text-[#3a3f57]">Notion</div>
									<div class="text-[11px] text-[#8A8FA3]">Pages & databases</div>
								</div>
							</button>
							<button class="flex items-center gap-3 rounded-[12px] border border-black/10 bg-white/60 p-3 hover:bg-white transition-colors cursor-pointer text-left">
								<div class="flex h-10 w-10 items-center justify-center rounded-[8px] bg-gray-100 text-gray-700 font-bold text-lg">
									<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12h20M12 2v20" /></svg>
								</div>
								<div>
									<div class="text-[13.5px] font-semibold text-[#3a3f57]">Website URL</div>
									<div class="text-[11px] text-[#8A8FA3]">Scrape public pages</div>
								</div>
							</button>
						</div>

						<div class="flex justify-end gap-2">
							<Dialog.Close
								class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-4 py-2 text-[13px] font-semibold text-[#5A5F72] transition-colors hover:bg-gray-50"
							>
								Cancel
							</Dialog.Close>
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>

			<button
				class="cursor-pointer rounded-[9px] border-none bg-pink px-[15px] py-[9px] text-[13px] font-semibold text-white shadow-[0_6px_14px_-5px_rgba(216,63,155,0.7)] hover:bg-[#c22f88]"
				>Create article</button
			>
		</div>
	</div>

	<div class="mb-[18px] grid grid-cols-2 lg:grid-cols-4 gap-[14px]">
		{#each knowStats as s, i}
			<div
				use:staggerEntrance={{ delay: i * 0.1 }}
				class="rounded-[15px] border border-[#EAEBF3] bg-white/60 p-4 shadow-[0_15px_30px_rgba(0,0,0,0.04)] backdrop-blur-xl"
			>
				<div class="mb-2 text-[11.5px] font-medium text-[#7a7f95]">{s.label}</div>
				<div class="text-2xl font-bold tracking-[-0.4px]" style="color: {s.color}">{s.value}</div>
			</div>
		{/each}
	</div>

	<div class="grid grid-cols-[1.4fr_1fr] items-start gap-4">
		<div>
			<Tabs.Root value="sources">
				<Tabs.List class="mb-[14px] flex gap-2">
					<Tabs.Trigger
						value="sources"
						class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white/60 px-4 py-2 text-[13.5px] font-semibold text-[#5A5F72] backdrop-blur-md transition-all hover:bg-white data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-white data-[state=active]:shadow-md"
					>
						Sources
					</Tabs.Trigger>
					<Tabs.Trigger
						value="documents"
						class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white/60 px-4 py-2 text-[13.5px] font-semibold text-[#5A5F72] backdrop-blur-md transition-all hover:bg-white data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-white data-[state=active]:shadow-md"
					>
						Documents
					</Tabs.Trigger>
				</Tabs.List>

				<Tabs.Content value="sources">
					<div class="grid grid-cols-2 gap-[14px]">
						{#each sources as s, i}
							<div
								use:staggerEntrance={{ delay: i * 0.05 + 0.1, y: 20 }}
								use:tilt3D
								class="rounded-[14px] border border-white/20 bg-white/50 p-4 shadow-[0_15px_30px_rgba(0,0,0,0.06)] backdrop-blur-2xl"
							>
								<div class="mb-3 flex items-center justify-between">
									<div class="text-[14.5px] font-semibold">{s.name}</div>
									<span style={s.statusStyle}>
										{#if s.syncing}
											<span
												class="inline-block h-[9px] w-[9px] animate-spin rounded-full border-2 border-current border-t-transparent"
											></span>
										{/if}
										{s.status}
									</span>
								</div>
								<div class="mb-1.5 flex justify-between text-xs text-[#8A8FA3]">
									<span>Documents</span><span class="font-semibold text-ink">{s.docs}</span>
								</div>
								<div class="mb-1.5 flex justify-between text-xs text-[#8A8FA3]">
									<span>Last sync</span><span class="font-semibold text-ink">{s.sync}</span>
								</div>
								<div class="flex justify-between text-xs text-[#8A8FA3]">
									<span>Personas</span><span class="font-semibold text-ink">{s.personas}</span>
								</div>
							</div>
						{/each}
					</div>
				</Tabs.Content>
				<Tabs.Content value="documents">
					<div
						use:staggerEntrance={{ delay: 0.1, y: 30 }}
						class="overflow-hidden rounded-2xl border border-[#EAEBF3] bg-white/60 shadow-[0_20px_40px_rgba(0,0,0,0.05)] backdrop-blur-xl"
					>
						<div
							class="grid grid-cols-[1.6fr_100px_96px_100px_1fr] gap-3 border-b border-[#EEEFF6] bg-white/40 px-[18px] py-3 text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase"
						>
							<div>Document</div>
							<div>Source</div>
							<div>Status</div>
							<div>Updated</div>
							<div>Personas</div>
						</div>
						{#each documents as d}
							<div
								class="grid grid-cols-[1.6fr_100px_96px_100px_1fr] items-center gap-3 border-b border-[#F1F2F8] px-[18px] py-[13px] transition-colors hover:bg-white/80"
							>
								<div class="text-[13.5px] font-medium">{d.name}</div>
								<div class="text-[12.5px] text-[#3a3f57]">{d.source}</div>
								<div><span style={d.statusStyle}>{d.status}</span></div>
								<div class="text-[12.5px] text-[#8A8FA3]">{d.updated}</div>
								<div class="text-[12.5px] text-[#3a3f57]">{d.personas}</div>
							</div>
						{/each}
					</div>
				</Tabs.Content>
			</Tabs.Root>
		</div>

		<div
			use:staggerEntrance={{ delay: 0.2 }}
			class="sticky top-0 rounded-2xl border border-[#EAEBF3] bg-white/60 p-5 shadow-[0_20px_40px_rgba(0,0,0,0.05)] backdrop-blur-xl"
		>
			<div class="mb-[14px] flex items-center gap-2">
				<svg
					width="17"
					height="17"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#7552ED"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg
				>
				<span class="text-[14px] font-bold">Retrieval test</span>
			</div>
			<div class="mb-1.5 text-xs text-[#8A8FA3]">Question</div>
			<div
				class="mb-4 rounded-[11px] border border-white/40 bg-white/40 px-[14px] py-3 text-[13.5px] font-medium text-[#3a3f57] shadow-inner"
			>
				Can a customer receive a refund after 30 days?
			</div>
			<div class="mb-2.5 text-xs text-[#8A8FA3]">Retrieved sources</div>
			<div class="flex flex-col gap-[9px]">
				{#each retrieval as r, i}
					<div
						use:staggerEntrance={{ delay: i * 0.1 + 0.3, y: 15 }}
						class="rounded-[11px] border border-white/20 bg-white/50 px-[13px] py-[11px] shadow-sm transition-transform hover:-translate-y-[2px]"
					>
						<div class="mb-[7px] flex items-center justify-between">
							<span class="text-[13px] font-semibold">{r.name}</span>
							<span class="text-xs font-bold text-[#0f8a51]">{r.score}</span>
						</div>
						<div class="h-[5px] overflow-hidden rounded-full bg-black/5">
							<div class="h-full rounded-full bg-green" style="width: {r.score}"></div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
