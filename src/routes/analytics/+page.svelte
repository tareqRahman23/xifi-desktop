<script lang="ts">
	import { AN_KPIS, AN_CHANNELS, AN_TOP_INTENTS, COLORS } from '$lib/data.svelte';
	import { staggerEntrance, tilt3D } from '$lib/animations';
	import { Tabs } from 'bits-ui';

	let anKpis = $derived(
		AN_KPIS.map((k) => ({
			label: k[0] as string,
			value: k[1] as string,
			delta: k[2] as string,
			color: k[3] as string
		}))
	);

	let anChannels = $derived(
		AN_CHANNELS.map((c) => ({
			name: c[0] as string,
			pct: c[1] as string,
			color: c[2] as string
		}))
	);

	let anTopIntents = $derived(
		AN_TOP_INTENTS.map((t) => ({
			name: t[0] as string,
			count: (t[1] as number).toLocaleString(),
			pct: t[2] as string
		}))
	);

	let anTab = $state('Volume');

	let anBarData = $derived(
		(
			{
				Volume: [52, 58, 63, 60, 71, 78, 74, 82, 79, 88, 84, 92, 87, 95],
				Cost: [31, 34, 33, 38, 42, 40, 44, 41, 48, 45, 52, 49, 55, 51],
				Sentiment: [60, 58, 63, 66, 62, 70, 68, 72, 71, 74, 72, 76, 73, 72]
			} as Record<string, number[]>
		)[anTab] || []
	);

	let anMax = $derived(Math.max(...anBarData));

	let anBars = $derived(
		anBarData.map((v, i) => ({
			h: Math.round((v / anMax) * 150) + 'px',
			label: ((9 + i) % 24).toString()
		}))
	);

	let anBarColor = $derived(
		(
			{ Volume: COLORS.blue, Cost: COLORS.amber, Sentiment: COLORS.green } as Record<string, string>
		)[anTab] || COLORS.blue
	);
</script>

<div class="max-w-[1520px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[18px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Analytics</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">Performance across the last 30 days</p>
	</div>

	<div class="mb-[16px] grid grid-cols-[repeat(auto-fit,minmax(168px,1fr))] gap-[14px]">
		{#each anKpis as k, i}
			<div
				use:staggerEntrance={{ delay: i * 0.1 }}
				use:tilt3D
				class="rounded-[15px] border border-white/40 bg-white/50 px-[16px] py-[15px] shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="mb-[9px] text-[11.5px] text-[#7a7f95]">{k.label}</div>
				<div class="text-[24px] leading-none font-bold tracking-[-0.5px]">{k.value}</div>
				<div class="mt-[8px] text-[12px] font-semibold" style="color:{k.color};">
					{k.delta}
				</div>
			</div>
		{/each}
	</div>

	<div class="grid grid-cols-[1.7fr_1fr] gap-[16px]">
		<div
			use:staggerEntrance={{ delay: 0.2, y: 30 }}
			class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			<div class="mb-[16px] flex items-center justify-between">
				<div class="text-[15px] font-semibold">Trend by hour</div>
				<Tabs.Root bind:value={anTab}>
					<Tabs.List class="flex gap-2">
						{#each ['Volume', 'Cost', 'Sentiment'] as t}
							<Tabs.Trigger
								value={t}
								class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-[14px] py-[7px] text-[12.5px] font-semibold text-[#5A5F72] data-[state=active]:border-transparent data-[state=active]:bg-[#101239] data-[state=active]:text-white"
							>
								{t}
							</Tabs.Trigger>
						{/each}
					</Tabs.List>
				</Tabs.Root>
			</div>
			<div class="flex h-[158px] items-end gap-[7px]">
				{#each anBars as b}
					<div class="flex h-full flex-1 flex-col justify-end">
						<div
							class="w-full rounded-t-[4px] transition-[height] duration-400 ease-out"
							style="background:{anBarColor}; height:{b.h};"
						></div>
						<div class="mt-[5px] text-center text-[9.5px] text-[#b0b4c6]">{b.label}</div>
					</div>
				{/each}
			</div>
		</div>

		<div
			use:staggerEntrance={{ delay: 0.3, y: 30 }}
			class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			<div class="mb-[16px] text-[15px] font-semibold">Channel mix</div>
			<div class="flex flex-col gap-[13px]">
				{#each anChannels as c}
					<div>
						<div class="mb-[5px] flex justify-between text-[12.5px]">
							<span class="font-medium text-[#3a3f57]">{c.name}</span>
							<span class="font-semibold">{c.pct}</span>
						</div>
						<div class="h-[7px] overflow-hidden rounded-full bg-black/5">
							<div class="h-full rounded-full" style="background:{c.color}; width:{c.pct};"></div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<div
		use:staggerEntrance={{ delay: 0.4, y: 30 }}
		class="mt-[16px] rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
	>
		<div class="mb-[14px] text-[15px] font-semibold">Top intents</div>
		<div class="grid grid-cols-2 gap-x-[40px] gap-y-[10px]">
			{#each anTopIntents as t}
				<div class="flex items-center gap-[12px]">
					<div class="w-[150px] shrink-0 text-[13.5px] font-medium">{t.name}</div>
					<div class="h-[8px] flex-1 overflow-hidden rounded-full bg-black/5">
						<div class="h-full rounded-full bg-blue" style="width:{t.pct};"></div>
					</div>
					<div class="w-[56px] shrink-0 text-right text-[12.5px] font-semibold">
						{t.count}
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>
