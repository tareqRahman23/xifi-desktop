<script lang="ts">
	import { CAMP, CALLS, COLORS } from '$lib/data.svelte';
	import { staggerEntrance, tilt3D } from '$lib/animations';
	import { Dialog } from 'bits-ui';

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let campaigns = $derived(
		CAMP.map((c) => ({
			name: c[0] as string,
			persona: c[1] as string,
			status: c[2] as string,
			dialed: c[3] as number,
			connected: c[4] as number,
			rate: c[5] as string,
			accent: c[6] as string,
			statusStyle: badge(
				c[2] === 'Active' ? COLORS.green : c[2] === 'Paused' ? COLORS.amber : COLORS.faint
			),
			pct: c[3] ? Math.round(((c[4] as number) / (c[3] as number)) * 100) + '%' : '0%'
		}))
	);

	const callOutC: Record<string, string> = {
		Escalated: COLORS.coral,
		Resolved: COLORS.green,
		Voicemail: COLORS.amber,
		Connected: COLORS.blue
	};

	let callLog = $derived(
		CALLS.map((r) => ({
			num: r[0] as string,
			who: r[1] as string,
			persona: r[2] as string,
			dir: r[3] as string,
			dur: r[4] as string,
			out: r[5] as string,
			sent: r[6] as string,
			dirStyle: badge(r[3] === 'Inbound' ? COLORS.violet : COLORS.blue),
			outStyle: badge(callOutC[r[5] as string])
		}))
	);
</script>

<div class="max-w-[1520px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[18px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Calls</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">Live voice traffic and outbound campaigns</p>
	</div>
	<div class="mb-[12px] text-[12px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase">
		Campaigns
	</div>
	<div class="mb-[26px] grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-[14px]">
		{#each campaigns as c, i}
			<div
				use:staggerEntrance={{ delay: i * 0.1 }}
				use:tilt3D
				class="rounded-[15px] border border-white/40 bg-white/50 p-4 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="mb-3 flex items-center justify-between">
					<span class="text-[14.5px] font-semibold">{c.name}</span>
					<span style={c.statusStyle}>{c.status}</span>
				</div>
				<div class="mb-2.5 text-[12px] text-[#8A8FA3]">Persona {c.persona}</div>
				<div class="mb-1.5 flex justify-between text-[12px]">
					<span class="text-[#8A8FA3]">Connected</span>
					<span class="font-semibold">{c.connected} / {c.dialed} · {c.rate}</span>
				</div>
				<div class="h-1.5 overflow-hidden rounded-full bg-black/5">
					<div class="h-full rounded-full" style="background:{c.accent}; width:{c.pct};"></div>
				</div>
			</div>
		{/each}
	</div>
	<div class="mb-[12px] text-[12px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase">
		Recent calls
	</div>
	<div
		use:staggerEntrance={{ delay: 0.3, y: 30 }}
		class="overflow-hidden rounded-[20px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
	>
		<div
			class="hidden md:grid grid-cols-[170px_1.4fr_96px_96px_76px_1fr_1fr] gap-3 border-b border-white/20 bg-white/30 px-[20px] py-[13px] text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase"
		>
			<div>Number</div>
			<div>Contact</div>
			<div>Persona</div>
			<div>Direction</div>
			<div>Dur.</div>
			<div>Outcome</div>
			<div>Sentiment</div>
		</div>
		{#each callLog as c}
			<Dialog.Root>
				<Dialog.Trigger
					class="w-full text-left cursor-pointer border-b border-black/5 transition-colors hover:bg-white/60"
				>
					<div
						class="flex flex-col md:grid md:grid-cols-[170px_1.4fr_96px_96px_76px_1fr_1fr] items-start md:items-center gap-1.5 md:gap-3 px-[20px] py-[13px]"
					>
						<div class="flex items-center gap-2">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Number:</div>
							<div class="font-mono text-[12px] text-[#3a3f57]">{c.num}</div>
						</div>
						<div class="text-[13.5px] font-semibold">{c.who}</div>
						<div class="hidden md:block text-[13px]">{c.persona}</div>
						<div class="hidden md:block"><span style={c.dirStyle}>{c.dir}</span></div>
						<div class="flex items-center gap-2">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Dur:</div>
							<div class="font-mono text-[12px]">{c.dur}</div>
						</div>
						<div class="flex items-center gap-2 md:block">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Outcome:</div>
							<span style={c.outStyle}>{c.out}</span>
						</div>
						<div class="hidden md:block text-[13px] text-[#3a3f57]">{c.sent}</div>
					</div>
				</Dialog.Trigger>
				<Dialog.Portal>
					<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
					<Dialog.Content
						class="fixed top-1/2 left-1/2 z-50 w-full max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
					>
						<Dialog.Title class="mb-1 flex items-center gap-2 text-[18px] font-bold tracking-[-0.3px]">
							Session Summary
							<span style={c.outStyle}>{c.out}</span>
						</Dialog.Title>
						<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
							Call detail record for {c.who} ({c.num}).
						</Dialog.Description>

						<div class="grid grid-cols-2 gap-4 mb-5 rounded-[12px] border border-black/10 bg-white/50 p-4">
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Duration</div>
								<div class="text-[13.5px] font-mono text-[#3a3f57]">{c.dur}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Direction</div>
								<div class="text-[13.5px] font-semibold">{c.dir}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">AI Persona</div>
								<div class="text-[13.5px] font-semibold">{c.persona}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Sentiment</div>
								<div class="text-[13.5px] font-semibold">{c.sent}</div>
							</div>
						</div>
						
						<div class="mb-5">
							<div class="text-[13px] font-semibold mb-2">Recent Timeline</div>
							<div class="text-[12px] text-[#5A5F72] space-y-2 border-l-2 border-black/10 pl-3 ml-1">
								<div><span class="font-mono text-[#8A8FA3] mr-2">00:00</span>Call initiated</div>
								<div><span class="font-mono text-[#8A8FA3] mr-2">00:02</span>AI greeted customer</div>
								<div><span class="font-mono text-[#8A8FA3] mr-2">00:45</span>Customer provided intent</div>
								<div><span class="font-mono text-[#8A8FA3] mr-2">{c.dur}</span>Call concluded - {c.out}</div>
							</div>
						</div>

						<div class="flex justify-end gap-2">
							<Dialog.Close
								class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-4 py-2 text-[13px] font-semibold text-[#5A5F72] transition-colors hover:bg-gray-50"
							>
								Close
							</Dialog.Close>
							<a
								href="/live"
								class="cursor-pointer rounded-[9px] border-none bg-pink px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-105 no-underline"
							>
								View Full Log
							</a>
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		{/each}
	</div>
</div>
