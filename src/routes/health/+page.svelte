<script lang="ts">
	import { SVC, INCIDENTS, COLORS } from '$lib/data.svelte';
	import { staggerEntrance } from '$lib/animations';

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let svc = $derived(
		SVC.map((s) => ({
			name: s[0] as string,
			status: s[1] as string,
			uptime: s[2] + '%',
			latency: s[3] as string,
			dot: s[4] as string,
			statusStyle: badge(s[4] as string)
		}))
	);

	let incidents = $derived(
		INCIDENTS.map((i) => ({
			status: i[0] as string,
			title: i[1] as string,
			dur: i[2] as string,
			date: i[3] as string,
			dot: i[4] as string,
			statusStyle: badge(i[4] as string)
		}))
	);
</script>

<div class="max-w-[1360px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[18px] flex items-center gap-[12px]">
		<h1 class="m-0 text-[24px] font-bold tracking-[-0.3px]">Platform Health</h1>
		<span
			class="inline-flex items-center gap-[7px] rounded-full bg-green/10 px-[11px] py-[5px] text-[12.5px] font-semibold text-[#0f8a51]"
		>
			<span class="h-[8px] w-[8px] animate-[livepulse_2s_infinite] rounded-full bg-green"></span>
			All systems operational
		</span>
	</div>

	<div class="grid grid-cols-[1.5fr_1fr] items-start gap-[16px]">
		<div
			use:staggerEntrance={{ delay: 0.1, y: 30 }}
			class="overflow-hidden rounded-[16px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			<div
				class="border-b border-white/20 bg-white/30 px-[20px] py-[16px] text-[15px] font-semibold"
			>
				Services
			</div>
			{#each svc as s}
				<div
					class="grid grid-cols-[1.4fr_110px_90px_80px] items-center gap-[12px] border-b border-black/5 px-[20px] py-[14px]"
				>
					<div class="flex items-center gap-[10px]">
						<span class="h-[9px] w-[9px] shrink-0 rounded-full" style="background:{s.dot};"></span>
						<span class="text-[13.5px] font-medium">{s.name}</span>
					</div>
					<div><span style={s.statusStyle}>{s.status}</span></div>
					<div class="text-[12.5px] text-[#5A5F72]">{s.uptime} up</div>
					<div class="text-right font-mono text-[12.5px]">{s.latency}</div>
				</div>
			{/each}
		</div>

		<div
			use:staggerEntrance={{ delay: 0.2, y: 30 }}
			class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			<div class="mb-[16px] text-[15px] font-semibold">Recent incidents</div>
			<div class="flex flex-col gap-[14px]">
				{#each incidents as i}
					<div class="flex gap-[12px]">
						<span class="mt-[5px] h-[9px] w-[9px] shrink-0 rounded-full" style="background:{i.dot};"
						></span>
						<div>
							<div class="text-[13.5px] font-semibold">{i.title}</div>
							<div class="mt-[2px] text-[12px] text-[#8A8FA3]">
								{i.date} · resolved in {i.dur}
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
