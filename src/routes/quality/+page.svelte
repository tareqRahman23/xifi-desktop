<script lang="ts">
	import { Q_SCORE, Q_CATS, Q_REV, COLORS } from '$lib/data.svelte';
	import { staggerEntrance, tilt3D } from '$lib/animations';

	let qScore = $derived(
		Q_SCORE.map((q) => ({
			label: q[0] as string,
			value: q[1] as string,
			color: q[2] as string
		}))
	);

	let qCats = $derived(
		Q_CATS.map((c) => ({
			name: c[0] as string,
			pct: c[1] + '%',
			w: c[1] + '%',
			color:
				(c[1] as number) >= 90 ? COLORS.green : (c[1] as number) >= 80 ? COLORS.amber : COLORS.coral
		}))
	);

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let qReviews = $derived(
		Q_REV.map((r) => ({
			id: r[0] as string,
			persona: r[1] as string,
			intent: r[2] as string,
			score: r[3] + '%',
			scoreColor:
				(r[3] as number) >= 90
					? COLORS.green
					: (r[3] as number) >= 80
						? COLORS.amber
						: COLORS.coral,
			flag: r[4] as string,
			note: r[5] as string,
			flagStyle: badge(
				r[4] === 'Passed' ? COLORS.green : r[4] === 'Flagged' ? COLORS.coral : COLORS.amber
			)
		}))
	);
</script>

<div class="max-w-[1440px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[18px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Quality</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">Automated QA scoring across sampled conversations</p>
	</div>

	<div class="mb-[16px] grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[14px]">
		{#each qScore as q, i}
			<div
				use:staggerEntrance={{ delay: i * 0.1 }}
				use:tilt3D
				class="rounded-[15px] border border-white/40 bg-white/50 px-[16px] py-[15px] shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="mb-[8px] text-[11.5px] text-[#7a7f95]">{q.label}</div>
				<div class="text-[26px] leading-none font-bold tracking-[-0.5px]" style="color:{q.color};">
					{q.value}
				</div>
			</div>
		{/each}
	</div>

	<div class="grid grid-cols-[1fr_1.6fr] items-start gap-[16px]">
		<div
			use:staggerEntrance={{ delay: 0.2, y: 30 }}
			class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			<div class="mb-[16px] text-[15px] font-semibold">Score by category</div>
			<div class="flex flex-col gap-[14px]">
				{#each qCats as c}
					<div>
						<div class="mb-[5px] flex justify-between text-[12.5px]">
							<span class="font-medium text-[#3a3f57]">{c.name}</span>
							<span class="font-bold" style="color:{c.color};">{c.pct}</span>
						</div>
						<div class="h-[7px] overflow-hidden rounded-full bg-black/5">
							<div class="h-full rounded-full" style="background:{c.color}; width:{c.w};"></div>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div
			use:staggerEntrance={{ delay: 0.3, y: 30 }}
			class="overflow-hidden rounded-[16px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			<div
				class="grid grid-cols-[96px_88px_1fr_70px_96px] gap-[12px] border-b border-white/20 bg-white/30 px-[18px] py-[13px] text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase"
			>
				<div>ID</div>
				<div>Persona</div>
				<div>Note</div>
				<div>Score</div>
				<div>Result</div>
			</div>
			{#each qReviews as r}
				<div class="cursor-pointer border-b border-black/5 transition-colors hover:bg-white/60">
					<div
						class="grid grid-cols-[96px_88px_1fr_70px_96px] items-center gap-[12px] px-[18px] py-[13px]"
					>
						<div class="font-mono text-[12px] text-[#3a3f57]">{r.id}</div>
						<div class="text-[13px] font-medium">{r.persona}</div>
						<div class="text-[12.5px] text-[#5A5F72]">{r.note}</div>
						<div class="text-[13.5px] font-bold" style="color:{r.scoreColor};">{r.score}</div>
						<div><span style={r.flagStyle}>{r.flag}</span></div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>
