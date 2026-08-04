<script lang="ts">
	import { INS } from '$lib/data.svelte';
	import { staggerEntrance, tilt3D } from '$lib/animations';

	let insights = $derived(
		INS.map((i) => ({
			kind: i[0] as string,
			title: i[1] as string,
			body: i[2] as string,
			cta: i[3] as string,
			accent: i[4] as string,
			tagStyle: `display:inline-block;font-size:10.5px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;padding:3px 9px;border-radius:7px;color:${i[4]};background:${i[4]}18;`,
			label: (
				{
					trend: 'Trend',
					win: 'Win',
					anomaly: 'Anomaly',
					cost: 'Cost',
					csat: 'CSAT',
					knowledge: 'Knowledge'
				} as Record<string, string>
			)[i[0] as string]
		}))
	);
</script>

<div class="max-w-[1400px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[20px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Insights</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">
			AI-surfaced trends, anomalies and recommendations · updated hourly
		</p>
	</div>
	<div class="grid grid-cols-[repeat(auto-fill,minmax(360px,1fr))] gap-[16px]">
		{#each insights as i, idx}
			<div
				use:staggerEntrance={{ delay: idx * 0.1 }}
				use:tilt3D
				class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
				style="border-top:3px solid {i.accent};"
			>
				<span style={i.tagStyle}>{i.label}</span>
				<div class="my-[12px] text-[16.5px] leading-[1.3] font-bold tracking-[-0.2px]">
					{i.title}
				</div>
				<div class="mb-[16px] text-[13.5px] leading-[1.55] text-[#5A5F72]">{i.body}</div>
				<div
					class="flex cursor-pointer items-center gap-[6px] text-[13px] font-semibold transition-opacity hover:opacity-80"
					style="color:{i.accent};"
				>
					{i.cta}
					<svg
						width="15"
						height="15"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2.2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M5 12h14M13 6l6 6-6 6" />
					</svg>
				</div>
			</div>
		{/each}
	</div>
</div>
