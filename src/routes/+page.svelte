<script lang="ts">
	import { globalState, COLORS } from '$lib/data.svelte';
	import { staggerEntrance, tilt3D } from '$lib/animations';
	import { Select, Dialog, Switch } from 'bits-ui';

	const h = new Date().getHours();
	const greeting =
		(h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + ', Sarah';
	const filters = ['Today', 'All teams', 'All channels', 'All personas'];

	const barVals = [
		[22, 10],
		[28, 13],
		[34, 15],
		[41, 12],
		[52, 18],
		[63, 22],
		[71, 26],
		[66, 20],
		[58, 24],
		[74, 28],
		[81, 24],
		[69, 19],
		[77, 23],
		[84, 30]
	];
	const bars = barVals.map((v, i) => ({
		h1: v[0] + 'px',
		h2: v[1] + 'px',
		label: String((9 + i) % 24)
	}));

	const sv = [38, 42, 40, 48, 55, 52, 60, 58, 66, 63, 70, 72];
	const pts = sv.map((v, i) => [(i * (260 / 11)).toFixed(1), (84 - (v / 80) * 72 - 6).toFixed(1)]);
	const sentPoints = pts.map((p) => p.join(',')).join(' ');
	const sentArea = `0,84 ${sentPoints} 260,84`;

	const costRows = [
		{ name: 'GPT-4o', val: '$78.40', pct: '62%', color: COLORS.blue },
		{ name: 'Llama-3.1-70B · local', val: '$21.10', pct: '22%', color: COLORS.violet },
		{ name: 'Whisper STT', val: '$34.60', pct: '40%', color: COLORS.green },
		{ name: 'ElevenLabs TTS', val: '$28.90', pct: '34%', color: COLORS.pink },
		{ name: 'Avatar render', val: '$21.20', pct: '18%', color: COLORS.amber }
	];

	let layout: Record<string, boolean> = $state({
		activeSessions: true,
		conversationsToday: true,
		aiResolutionRate: true,
		humanEscalations: true,
		avgResponseTime: true,
		estCostToday: true,
		conversationsByHour: true,
		customerSentiment: true,
		costByModel: true,
		liveActivity: true,
		aiVsHuman: true
	});
</script>

<div class="max-w-[1520px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[22px] flex flex-wrap items-end justify-between gap-5">
		<div>
			<h1 class="m-0 mb-1.5 text-[26px] font-bold tracking-[-0.4px]">{greeting}</h1>
			<p class="m-0 text-[14.5px] text-[#5A5F72]">
				Your AI frontline has handled {globalState.conversationsToday.toLocaleString()} conversations
				today · {globalState.activeSessions} sessions active right now.
			</p>
		</div>
		<div class="flex flex-wrap items-center gap-2">
			{#each filters as f}
				<Select.Root type="single" value={f}>
					<Select.Trigger
						class="flex cursor-pointer items-center gap-[7px] rounded-[9px] border border-white/40 bg-white/50 px-3 py-2 text-[12.5px] font-medium text-[#3a3f57] shadow-sm backdrop-blur-md transition-colors hover:border-white/60 hover:bg-white/80"
					>
						{f}
						<svg
							width="13"
							height="13"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#9296AB"
							stroke-width="2.2"
							stroke-linecap="round"
						>
							<path d="M6 9l6 6 6-6" />
						</svg>
					</Select.Trigger>
					<Select.Content
						class="z-50 min-w-[140px] overflow-hidden rounded-[10px] border border-white/40 bg-white/90 p-1 shadow-lg backdrop-blur-xl"
					>
						<Select.Item
							value={f}
							label={f}
							class="cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-medium text-[#3a3f57] transition-colors outline-none data-[highlighted]:bg-pink/10 data-[highlighted]:text-pink"
						>
							{f}
						</Select.Item>
					</Select.Content>
				</Select.Root>
			{/each}
			<a
				href="/live"
				class="flex cursor-pointer items-center gap-[7px] rounded-[9px] border-none bg-pink px-[15px] py-[9px] text-[13px] font-semibold text-white no-underline shadow-[0_6px_14px_-5px_rgba(216,63,155,0.7)] hover:bg-[#c22f88]"
			>
				<svg
					width="15"
					height="15"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#fff"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<circle cx="12" cy="12" r="9" />
					<path d="M10 8l6 4-6 4z" fill="#fff" />
				</svg>
				Start live session
				<span
					class="ml-1 flex h-4 items-center justify-center rounded-[4px] bg-white/20 px-1.5 font-sans text-[9px] font-bold text-white shadow-inner"
					>⌥L</span
				>
			</a>
			<Dialog.Root>
				<Dialog.Trigger
					class="flex cursor-pointer items-center gap-[7px] rounded-[9px] border border-white/40 bg-white/50 px-[15px] py-[9px] text-[13px] font-semibold text-[#3a3f57] shadow-sm backdrop-blur-md transition-colors hover:border-white/60 hover:bg-white/80"
				>
					<svg
						width="15"
						height="15"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M12 20h9" />
						<path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
					</svg>
					Edit layout
				</Dialog.Trigger>
				<Dialog.Portal>
					<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
					<Dialog.Content
						class="fixed top-1/2 left-1/2 z-50 w-full max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
					>
						<Dialog.Title class="mb-1 text-[18px] font-bold tracking-[-0.3px]"
							>Edit Overview Layout</Dialog.Title
						>
						<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
							Toggle the visibility of widgets on your dashboard.
						</Dialog.Description>

						<div class="flex flex-col gap-3">
							{#each Object.entries(layout) as [key, value]}
								<div class="flex items-center justify-between">
									<label for={key} class="text-[13.5px] font-medium text-[#3a3f57] capitalize">
										{key.replace(/([A-Z])/g, ' $1').trim()}
									</label>
									<Switch.Root
										bind:checked={layout[key]}
										id={key}
										class="peer inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-green data-[state=unchecked]:bg-[#e6e7f2]"
									>
										<Switch.Thumb
											class="pointer-events-none block h-[16px] w-[16px] rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-[16px] data-[state=unchecked]:translate-x-0"
										/>
									</Switch.Root>
								</div>
							{/each}
						</div>

						<div class="mt-6 flex justify-end">
							<Dialog.Close
								class="cursor-pointer rounded-[9px] border-none bg-pink px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-105"
							>
								Done
							</Dialog.Close>
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</div>
	</div>

	<div class="mb-4 grid grid-cols-[repeat(auto-fit,minmax(168px,1fr))] gap-[14px]">
		<!-- Active Sessions -->
		{#if layout.activeSessions}
			<div
				use:staggerEntrance={{ delay: 0.1 }}
				use:tilt3D
				class="relative overflow-hidden rounded-[15px] border border-white/40 bg-white/50 p-4 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="absolute top-0 left-0 h-[3px] w-full bg-blue opacity-85"></div>
				<div class="mb-2.5 flex items-center gap-1.5">
					<span class="text-[11.5px] font-medium text-[#7a7f95]">Active sessions</span>
					<span class="h-1.5 w-1.5 animate-[livepulse_2s_infinite] rounded-full bg-green"></span>
				</div>
				<div class="text-[27px] leading-none font-bold tracking-[-0.5px]">
					{globalState.activeSessions}
				</div>
				<div class="mt-[9px] flex items-center gap-1 text-xs font-semibold text-green">
					<span></span><span>live now</span>
				</div>
			</div>
		{/if}

		<!-- Conversations Today -->
		{#if layout.conversationsToday}
			<div
				use:staggerEntrance={{ delay: 0.15 }}
				use:tilt3D
				class="relative overflow-hidden rounded-[15px] border border-white/40 bg-white/50 p-4 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="absolute top-0 left-0 h-[3px] w-full bg-pink opacity-85"></div>
				<div class="mb-2.5 flex items-center gap-1.5">
					<span class="text-[11.5px] font-medium text-[#7a7f95]">Conversations today</span>
					<span class="h-1.5 w-1.5 animate-[livepulse_2s_infinite] rounded-full bg-green"></span>
				</div>
				<div class="text-[27px] leading-none font-bold tracking-[-0.5px]">
					{globalState.conversationsToday.toLocaleString()}
				</div>
				<div class="mt-[9px] flex items-center gap-1 text-xs font-semibold text-green">
					<span>▲</span><span>+8.2% vs yesterday</span>
				</div>
			</div>
		{/if}

		<!-- AI Resolution Rate -->
		{#if layout.aiResolutionRate}
			<div
				use:staggerEntrance={{ delay: 0.2 }}
				use:tilt3D
				class="relative overflow-hidden rounded-[15px] border border-white/40 bg-white/50 p-4 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="absolute top-0 left-0 h-[3px] w-full bg-green opacity-85"></div>
				<div class="mb-2.5 flex items-center gap-1.5">
					<span class="text-[11.5px] font-medium text-[#7a7f95]">AI resolution rate</span>
				</div>
				<div class="text-[27px] leading-none font-bold tracking-[-0.5px]">78%</div>
				<div class="mt-[9px] flex items-center gap-1 text-xs font-semibold text-green">
					<span>▲</span><span>+3.1 pts</span>
				</div>
			</div>
		{/if}

		<!-- Human Escalations -->
		{#if layout.humanEscalations}
			<div
				use:staggerEntrance={{ delay: 0.25 }}
				use:tilt3D
				class="relative overflow-hidden rounded-[15px] border border-white/40 bg-white/50 p-4 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="absolute top-0 left-0 h-[3px] w-full bg-coral opacity-85"></div>
				<div class="mb-2.5 flex items-center gap-1.5">
					<span class="text-[11.5px] font-medium text-[#7a7f95]">Human escalations</span>
				</div>
				<div class="text-[27px] leading-none font-bold tracking-[-0.5px]">42</div>
				<div class="mt-[9px] flex items-center gap-1 text-xs font-semibold text-green">
					<span>▼</span><span>−6 vs yesterday</span>
				</div>
			</div>
		{/if}

		<!-- Avg Response Time -->
		{#if layout.avgResponseTime}
			<div
				use:staggerEntrance={{ delay: 0.3 }}
				use:tilt3D
				class="relative overflow-hidden rounded-[15px] border border-white/40 bg-white/50 p-4 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="absolute top-0 left-0 h-[3px] w-full bg-violet opacity-85"></div>
				<div class="mb-2.5 flex items-center gap-1.5">
					<span class="text-[11.5px] font-medium text-[#7a7f95]">Avg response time</span>
				</div>
				<div class="text-[27px] leading-none font-bold tracking-[-0.5px]">1.8s</div>
				<div class="mt-[9px] flex items-center gap-1 text-xs font-semibold text-green">
					<span>▼</span><span>−0.3s</span>
				</div>
			</div>
		{/if}

		<!-- Est Cost Today -->
		{#if layout.estCostToday}
			<div
				use:staggerEntrance={{ delay: 0.35 }}
				use:tilt3D
				class="relative overflow-hidden rounded-[15px] border border-white/40 bg-white/50 p-4 shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="absolute top-0 left-0 h-[3px] w-full bg-amber opacity-85"></div>
				<div class="mb-2.5 flex items-center gap-1.5">
					<span class="text-[11.5px] font-medium text-[#7a7f95]">Est. cost today</span>
					<span class="h-1.5 w-1.5 animate-[livepulse_2s_infinite] rounded-full bg-green"></span>
				</div>
				<div class="text-[27px] leading-none font-bold tracking-[-0.5px]">
					${globalState.cost.toFixed(2)}
				</div>
				<div class="mt-[9px] flex items-center gap-1 text-xs font-semibold text-amber">
					<span>▲</span><span>+$12.40 vs plan</span>
				</div>
			</div>
		{/if}
	</div>

	<div class="grid grid-cols-[1.7fr_1fr] gap-4">
		<div class="flex flex-col gap-4">
			{#if layout.conversationsByHour}
				<div
					use:staggerEntrance={{ delay: 0.4 }}
					class="rounded-[20px] border border-white/40 bg-white/50 px-5 py-[18px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
				>
					<div class="mb-4 flex items-center justify-between">
						<div>
							<div class="text-[15px] font-semibold">Conversations by hour</div>
							<div class="mt-0.5 text-xs text-[#8A8FA3]">AI vs. human handling · last 14 hours</div>
						</div>
						<div class="flex gap-[14px] text-[11.5px] font-medium">
							<span class="flex items-center gap-1.5 text-[#5A5F72]"
								><span class="h-[9px] w-[9px] rounded-[3px] bg-blue"></span>AI</span
							>
							<span class="flex items-center gap-1.5 text-[#5A5F72]"
								><span class="h-[9px] w-[9px] rounded-[3px] bg-violet"></span>Human</span
							>
						</div>
					</div>
					<div class="flex h-[150px] items-end gap-2">
						{#each bars as b}
							<div class="flex h-full flex-1 flex-col justify-end gap-0.5">
								<div class="w-full rounded-t-[3px] bg-violet" style="height:{b.h2};"></div>
								<div class="w-full rounded-b-[3px] bg-blue" style="height:{b.h1};"></div>
								<div class="mt-1 text-center text-[9.5px] text-[#b0b4c6]">{b.label}</div>
							</div>
						{/each}
					</div>
				</div>
			{/if}
			<div class="grid grid-cols-2 gap-4">
				{#if layout.customerSentiment}
					<div
						use:staggerEntrance={{ delay: 0.45, y: 50 }}
						class="col-span-2 rounded-[20px] border border-white/40 bg-white/50 px-5 py-[18px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl sm:col-span-1"
					>
						<div class="text-[15px] font-semibold">Customer sentiment</div>
						<div class="mt-0.5 mb-3 text-xs text-[#8A8FA3]">Rolling 12-hour trend</div>
						<svg viewBox="0 0 260 84" class="h-[84px] w-full overflow-visible">
							<defs>
								<linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
									<stop offset="0" stop-color="#17B26A" stop-opacity=".28" />
									<stop offset="1" stop-color="#17B26A" stop-opacity="0" />
								</linearGradient>
							</defs>
							<polyline points={sentArea} fill="url(#sg)" stroke="none" />
							<polyline
								points={sentPoints}
								fill="none"
								stroke="#17B26A"
								stroke-width="2.4"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						<div class="mt-2 flex justify-between text-xs">
							<span class="text-[#8A8FA3]">Avg. positive</span>
							<span class="font-bold text-[#0f8a51]">72%</span>
						</div>
					</div>
				{/if}
				{#if layout.costByModel}
					<div
						use:staggerEntrance={{ delay: 0.5, y: 50 }}
						class="col-span-2 rounded-[20px] border border-white/40 bg-white/50 px-5 py-[18px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl sm:col-span-1"
					>
						<div class="text-[15px] font-semibold">Cost by model</div>
						<div class="mt-0.5 mb-[14px] text-xs text-[#8A8FA3]">Today · $184.20 total</div>
						<div class="flex flex-col gap-[11px]">
							{#each costRows as c}
								<div>
									<div class="mb-1 flex justify-between text-xs">
										<span class="font-medium text-[#3a3f57]">{c.name}</span>
										<span class="font-semibold text-ink">{c.val}</span>
									</div>
									<div class="h-1.5 overflow-hidden rounded-full bg-[#F0F1F7]">
										<div
											class="h-full rounded-full"
											style="background:{c.color}; width:{c.pct};"
										></div>
									</div>
								</div>
							{/each}
						</div>
					</div>
				{/if}
			</div>
		</div>

		<div class="flex flex-col gap-4">
			{#if layout.liveActivity}
				<div
					use:staggerEntrance={{ delay: 0.55 }}
					class="rounded-[20px] border border-white/40 bg-white/50 px-5 py-[18px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
				>
					<div class="mb-[14px] flex items-center justify-between">
						<div class="flex items-center gap-2 text-[15px] font-semibold">
							Live activity <span
								class="h-[7px] w-[7px] animate-[livepulse_2s_infinite] rounded-full bg-green"
							></span>
						</div>
						<span class="cursor-pointer text-xs text-[#8A8FA3] hover:text-ink">View all</span>
					</div>
					<div class="flex flex-col">
						{#each globalState.feed as e (e.key)}
							<div
								class="flex animate-[feedin_0.4s_ease] gap-[11px] border-b border-[#F1F2F8] py-[9px]"
							>
								<div
									class="mt-[5px] h-2 w-2 shrink-0 rounded-full"
									style="background:{e.color};"
								></div>
								<div class="min-w-0">
									<div class="text-[13px] leading-snug text-[#2a2e44]">{e.text}</div>
									<div class="mt-0.5 font-mono text-[11px] text-[#a1a5b8]">{e.time}</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/if}
			{#if layout.aiVsHuman}
				<div
					use:staggerEntrance={{ delay: 0.6 }}
					class="rounded-[20px] border border-white/40 bg-white/50 px-5 py-[18px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
				>
					<div class="mb-4 text-[15px] font-semibold">AI vs. human resolutions</div>
					<div class="flex items-center gap-5">
						<div
							class="flex h-[118px] w-[118px] shrink-0 items-center justify-center rounded-full bg-[conic-gradient(#2F63F5_0_78%,#7552ED_78%_100%)]"
						>
							<div
								class="flex h-[80px] w-[80px] flex-col items-center justify-center rounded-full bg-white"
							>
								<div class="text-[23px] leading-none font-bold">78%</div>
								<div class="text-[10px] text-[#8A8FA3]">AI resolved</div>
							</div>
						</div>
						<div class="flex flex-1 flex-col gap-3">
							<div>
								<div class="flex items-center gap-[7px] text-[13px] font-semibold">
									<span class="h-2.5 w-2.5 rounded-[3px] bg-blue"></span>AI autonomous
								</div>
								<div class="ml-[17px] text-xs text-[#8A8FA3]">1,002 conversations</div>
							</div>
							<div>
								<div class="flex items-center gap-[7px] text-[13px] font-semibold">
									<span class="h-2.5 w-2.5 rounded-[3px] bg-violet"></span>Human escalated
								</div>
								<div class="ml-[17px] text-xs text-[#8A8FA3]">282 conversations</div>
							</div>
						</div>
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>
