<script lang="ts">
	import { globalState, SESSIONS_DATA, COLORS } from '$lib/data.svelte';
	import { Dialog } from 'bits-ui';

	const liveTabs = ['All', 'Calls', 'Chat', 'Escalated', 'At risk'];
	let activeTab = $state('All');

	const sentC = (x: string) =>
		({
			Positive: COLORS.green,
			Neutral: COLORS.faint,
			Negative: COLORS.coral,
			Frustrated: COLORS.coral
		})[x] || COLORS.faint;
	const chanC = (x: string) => (x === 'Voice' ? COLORS.violet : COLORS.blue);
	const riskC = (x: string) =>
		({ High: COLORS.red, Med: COLORS.amber, Low: COLORS.green })[x] || COLORS.faint;

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	const fmt = (s: number) => {
		const m = Math.floor(s / 60),
			ss = s % 60;
		return (m < 10 ? '0' : '') + m + ':' + (ss < 10 ? '0' : '') + ss;
	};

	const wf = (color: string, n: number) =>
		Array.from({ length: n }, (_, i) => ({
			style: `width:2.5px;border-radius:2px;background:${color};height:${8 + Math.round(Math.abs(Math.sin(i * 1.7)) * 14)}px;transform-origin:bottom;animation:wave ${(0.7 + ((i * 7) % 9) / 12).toFixed(2)}s ease-in-out ${((i * 13) % 10) / 22}s infinite;`
		}));

	let sessions = $derived(
		SESSIONS_DATA.filter(
			(r) =>
				activeTab === 'All' ||
				(activeTab === 'Calls' && r[2] === 'Voice') ||
				(activeTab === 'Chat' && r[2] === 'Chat') ||
				(activeTab === 'Escalated' && r[7] === 'High') ||
				(activeTab === 'At risk' && (r[5] === 'Negative' || r[5] === 'Frustrated'))
		).map((r) => ({
			id: r[0] as string,
			customer: r[1] as string,
			channel: r[2] as string,
			persona: r[3] as string,
			intent: r[4] as string,
			sentiment: r[5] as string,
			conf: r[6] + '%',
			confColor:
				(r[6] as number) < 70 ? COLORS.coral : (r[6] as number) < 85 ? COLORS.amber : COLORS.green,
			risk: r[7] as string,
			crm: r[8] as string,
			dur: fmt(globalState.dur[r[0] as string] || 0),
			isVoice: r[2] === 'Voice',
			isChat: r[2] === 'Chat',
			wave: wf(chanC(r[2] as string), 16),
			chanStyle: badge(chanC(r[2] as string)),
			sentStyle: badge(sentC(r[5] as string))
		}))
	);
</script>

<div class="max-w-[1520px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[18px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-5">
		<div>
			<h1 class="m-0 mb-1 text-2xl font-bold tracking-[-0.3px]">Live Operations</h1>
			<p class="m-0 text-[14px] text-[#5A5F72]">
				{sessions.length} sessions in view · updating in real time
			</p>
		</div>
		<div class="flex flex-wrap gap-2 w-full md:w-auto">
			{#each liveTabs as t}
				<button
					onclick={() => (activeTab = t)}
					class="cursor-pointer rounded-[9px] border px-[15px] py-[7px] text-[13px] font-semibold flex-1 md:flex-none text-center {t ===
					activeTab
						? 'border-ink bg-ink text-white'
						: 'border-[#E7E8F1] bg-white text-[#5A5F72]'}"
				>
					{t}
				</button>
			{/each}
		</div>
	</div>

	<div class="overflow-hidden rounded-2xl border border-[#EAEBF3] bg-white">
		<div
			class="hidden md:grid grid-cols-[150px_1.6fr_88px_96px_1.1fr_1fr_96px_76px] gap-[14px] border-b border-[#EEEFF6] bg-[#FAFAFD] px-[22px] py-[13px] text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase"
		>
			<div>Session</div>
			<div>Customer / Waveform</div>
			<div>Channel</div>
			<div>Persona</div>
			<div>Intent</div>
			<div>Sentiment</div>
			<div>Confidence</div>
			<div>Dur.</div>
		</div>

		{#each sessions as s}
			<Dialog.Root>
				<Dialog.Trigger
					class="block w-full text-left cursor-pointer border-b border-[#F1F2F8] bg-white text-ink no-underline hover:bg-[#FAFAFD]"
				>
					<div
						class="flex flex-col md:grid md:grid-cols-[150px_1.6fr_88px_96px_1.1fr_1fr_96px_76px] items-start md:items-center gap-2 md:gap-[14px] px-[22px] py-[14px]"
					>
						<div class="flex items-center gap-2">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Session:</div>
							<div class="font-mono text-[12.5px] font-medium text-[#3a3f57]">{s.id}</div>
						</div>
						<div class="min-w-0 w-full">
							<div
								class="overflow-hidden text-[13.5px] font-semibold text-ellipsis whitespace-nowrap"
							>
								{s.customer}
							</div>
							{#if s.isVoice}
								<div class="mt-[5px] flex h-4 items-end gap-[2px]">
									{#each s.wave as w}
										<div style={w.style}></div>
									{/each}
								</div>
							{/if}
							{#if s.isChat}
								<div class="mt-1 text-[11px] text-[#a1a5b8]">via {s.crm}</div>
							{/if}
						</div>
						<div class="hidden md:block"><span style={s.chanStyle}>{s.channel}</span></div>
						<div class="hidden md:block text-[13px] font-medium">{s.persona}</div>
						<div class="flex items-center gap-2 md:block">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Intent:</div>
							<div class="text-[13px] text-[#3a3f57]">{s.intent}</div>
						</div>
						<div class="hidden md:block"><span style={s.sentStyle}>{s.sentiment}</span></div>
						<div class="hidden md:block text-[13px] font-semibold" style="color: {s.confColor}">{s.conf}</div>
						<div class="flex items-center gap-2 md:block">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Dur:</div>
							<div class="font-mono text-[12.5px] font-medium">{s.dur}</div>
						</div>
					</div>
				</Dialog.Trigger>
				<Dialog.Portal>
					<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
					<Dialog.Content
						class="fixed top-1/2 left-1/2 z-50 w-full max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
					>
						<Dialog.Title class="mb-1 flex items-center gap-2 text-[18px] font-bold tracking-[-0.3px]">
							Live Session
							<span style={s.chanStyle}>{s.channel}</span>
						</Dialog.Title>
						<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
							Active session with {s.customer} (ID: {s.id})
						</Dialog.Description>

						<div class="grid grid-cols-2 gap-4 mb-5 rounded-[12px] border border-black/10 bg-white/50 p-4">
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Intent</div>
								<div class="text-[13.5px] font-semibold">{s.intent}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Confidence</div>
								<div class="text-[13.5px] font-semibold" style="color: {s.confColor}">{s.conf}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Sentiment</div>
								<div class="text-[13.5px] font-semibold">{s.sentiment}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Duration</div>
								<div class="text-[13.5px] font-mono text-[#3a3f57]">{s.dur}</div>
							</div>
						</div>

						<div class="flex justify-end gap-2">
							<Dialog.Close
								class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-4 py-2 text-[13px] font-semibold text-[#5A5F72] transition-colors hover:bg-gray-50"
							>
								Close
							</Dialog.Close>
							<a
								href="/live/{s.id}"
								class="cursor-pointer rounded-[9px] border-none bg-pink px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-105 no-underline"
							>
								Watch Live
							</a>
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		{/each}
	</div>
</div>
