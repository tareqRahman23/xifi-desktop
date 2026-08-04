<script lang="ts">
	import { API_KEYS, WEBHOOKS, REQ_LOG, COLORS } from '$lib/data.svelte';
	import { staggerEntrance } from '$lib/animations';
	import { Dialog } from 'bits-ui';

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let apiKeys = $derived(
		API_KEYS.map((k) => ({
			name: k[0] as string,
			key: k[1] as string,
			created: k[2] as string,
			owner: k[3] as string
		}))
	);

	let webhooks = $derived(
		WEBHOOKS.map((w) => ({
			event: w[0] as string,
			url: w[1] as string,
			status: w[2] as string,
			statusStyle: badge(w[3] as string)
		}))
	);

	let reqLog = $derived(
		REQ_LOG.map((r) => ({
			code: r[0] as string,
			method: r[1] as string,
			path: r[2] as string,
			ms: r[3] as string,
			time: r[4] as string,
			codeColor:
				(r[0] as string)[0] === '2'
					? COLORS.green
					: (r[0] as string)[0] === '4'
						? COLORS.amber
						: COLORS.coral,
			methodColor: r[1] === 'GET' ? COLORS.blue : COLORS.violet
		}))
	);
</script>

<div class="max-w-[1400px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[20px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Developers</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">API keys, webhooks and live request logs</p>
	</div>

	<div class="mb-[16px] grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] items-start gap-[16px]">
		<div
			use:staggerEntrance={{ delay: 0.1, y: 30 }}
			class="overflow-hidden rounded-[16px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			<div
				class="flex items-center justify-between border-b border-white/20 bg-white/30 px-[20px] py-[16px]"
			>
				<span class="text-[15px] font-semibold">API keys</span>
				<Dialog.Root>
					<Dialog.Trigger
						class="cursor-pointer rounded-[8px] border-none bg-[#101239] px-[13px] py-[7px] text-[12.5px] font-semibold text-white transition-opacity hover:opacity-90"
					>
						Create key
					</Dialog.Trigger>
					<Dialog.Portal>
						<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
						<Dialog.Content
							class="fixed top-1/2 left-1/2 z-50 w-full max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
						>
							<Dialog.Title class="mb-1 text-[18px] font-bold tracking-[-0.3px]"
								>Create API Key</Dialog.Title
							>
							<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
								Generate a new API key for programmatic access.
							</Dialog.Description>

							<div class="mb-4">
								<label class="mb-1.5 block text-[12.5px] font-semibold text-[#3a3f57]">Key name</label>
								<input
									type="text"
									placeholder="e.g. Production Backend"
									class="w-full rounded-[9px] border border-black/10 bg-white/60 px-3 py-2 text-[13.5px] text-ink shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] outline-none placeholder:text-[#9296AB] focus:border-pink/50"
								/>
							</div>

							<div class="mb-6">
								<label class="mb-1.5 block text-[12.5px] font-semibold text-[#3a3f57]">Expiration</label>
								<select
									class="w-full rounded-[9px] border border-black/10 bg-white/60 px-3 py-2 text-[13.5px] text-ink shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] outline-none focus:border-pink/50"
								>
									<option value="30">30 days</option>
									<option value="90">90 days</option>
									<option value="365">1 year</option>
									<option value="never">Never expire</option>
								</select>
							</div>

							<div class="flex justify-end gap-2">
								<Dialog.Close
									class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-4 py-2 text-[13px] font-semibold text-[#5A5F72] transition-colors hover:bg-gray-50"
								>
									Cancel
								</Dialog.Close>
								<Dialog.Close
									class="cursor-pointer rounded-[9px] border-none bg-pink px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-105"
								>
									Generate Key
								</Dialog.Close>
							</div>
						</Dialog.Content>
					</Dialog.Portal>
				</Dialog.Root>
			</div>
			{#each apiKeys as k}
				<div
					class="grid grid-cols-[1fr_1.2fr_110px] items-center gap-[12px] border-b border-black/5 px-[20px] py-[14px]"
				>
					<div>
						<div class="text-[13.5px] font-semibold">{k.name}</div>
						<div class="text-[11.5px] text-[#8A8FA3]">Created {k.created} · {k.owner}</div>
					</div>
					<div
						class="rounded-[8px] border border-black/5 bg-white/40 px-[10px] py-[6px] font-mono text-[12.5px] text-[#3a3f57]"
					>
						{k.key}
					</div>
					<div
						class="cursor-pointer text-right text-[12.5px] font-semibold text-[#E5484D] transition-opacity hover:opacity-80"
					>
						Revoke
					</div>
				</div>
			{/each}
		</div>

		<div
			use:staggerEntrance={{ delay: 0.2, y: 30 }}
			class="overflow-hidden rounded-[16px] bg-[#101239] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]"
		>
			<div
				class="flex items-center gap-[8px] border-b border-[#262a4d] px-[20px] py-[16px] text-[15px] font-semibold text-white"
			>
				Live request log
				<span class="h-[7px] w-[7px] animate-[livepulse_2s_infinite] rounded-full bg-green"></span>
			</div>
			<div class="py-[8px]">
				{#each reqLog as r}
					<div
						class="flex items-center gap-[12px] px-[20px] py-[8px] font-mono text-[12px] transition-colors hover:bg-white/5"
					>
						<span class="w-[32px] shrink-0 font-semibold" style="color:{r.codeColor};"
							>{r.code}</span
						>
						<span class="w-[44px] shrink-0 font-semibold" style="color:{r.methodColor};"
							>{r.method}</span
						>
						<span class="flex-1 text-[#c3c7e4]">{r.path}</span>
						<span class="text-[#7f85ad]">{r.ms}</span>
						<span class="text-[#565c85]">{r.time}</span>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<div
		use:staggerEntrance={{ delay: 0.3, y: 30 }}
		class="overflow-hidden rounded-[16px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
	>
		<div class="border-b border-white/20 bg-white/30 px-[20px] py-[16px] text-[15px] font-semibold">
			Webhooks
		</div>
		{#each webhooks as w}
			<div
				class="grid grid-cols-[1fr_1.6fr_100px] items-center gap-[12px] border-b border-black/5 px-[20px] py-[13px]"
			>
				<div class="font-mono text-[12.5px] font-medium text-violet">{w.event}</div>
				<div
					class="overflow-hidden font-mono text-[12px] text-ellipsis whitespace-nowrap text-[#8A8FA3]"
				>
					{w.url}
				</div>
				<div><span style={w.statusStyle}>{w.status}</span></div>
			</div>
		{/each}
	</div>
</div>
