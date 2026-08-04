<script lang="ts">
	import { PERSONAS_DATA, COLORS } from '$lib/data.svelte';
	import { Dialog } from 'bits-ui';
	import { staggerEntrance, tilt3D } from '$lib/animations';

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let personas = $derived(
		PERSONAS_DATA.map((p) => ({
			name: p[0] as string,
			role: p[1] as string,
			dept: p[2] as string,
			channels: p[3] as string,
			lang: p[4] as string,
			model: p[5] as string,
			voice: p[6] as string,
			active: p[7] as number,
			res: p[8] + '%',
			status: p[9] as string,
			accent: p[10] as string,
			initial: (p[0] as string)[0],
			statusStyle: badge((p[9] as string) === 'Active' ? COLORS.green : COLORS.amber),
			avatarStyle: `width:46px;height:46px;border-radius:13px;background:linear-gradient(140deg,${p[10]},${p[10]}bb);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:19px;flex:0 0 46px;`,
			isDraft: (p[9] as string) === 'Draft'
		}))
	);

	let builderOpen = $state(false);
	let builderStep = $state(0);

	const STEPS = [
		'Identity',
		'Behavior',
		'Knowledge',
		'Voice',
		'Avatar',
		'Tools',
		'Guardrails',
		'Testing',
		'Deployment'
	];
</script>

<div class="max-w-[1520px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-5 flex flex-wrap items-center justify-between gap-5">
		<div>
			<h1 class="m-0 mb-1 text-2xl font-bold tracking-[-0.3px]">AI Personas</h1>
			<p class="m-0 text-[14px] text-[#5A5F72]">6 personas · 50 active sessions across channels</p>
		</div>
		<button
			onclick={() => {
				builderOpen = true;
				builderStep = 0;
			}}
			class="flex cursor-pointer items-center gap-[7px] rounded-[9px] border-none bg-pink px-[15px] py-[9px] text-[13px] font-semibold text-white shadow-[0_6px_14px_-5px_rgba(216,63,155,0.7)] hover:bg-[#c22f88]"
		>
			<svg
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="#fff"
				stroke-width="2.2"
				stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg
			>
			Create Persona
		</button>
	</div>

	<div class="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-4">
		{#each personas as p, i}
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				use:staggerEntrance={{ delay: i * 0.05 }}
				use:tilt3D
				onclick={() => {
					builderOpen = true;
					builderStep = 0;
				}}
				class="cursor-pointer rounded-2xl border border-white/40 bg-white/50 p-[18px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:shadow-[0_20px_40px_-10px_rgba(16,18,57,0.15)]"
			>
				<div class="mb-[15px] flex items-center gap-[13px]">
					<div style={p.avatarStyle}>{p.initial}</div>
					<div class="min-w-0 flex-1">
						<div class="flex items-center gap-2">
							<span class="text-[17px] font-bold">{p.name}</span>
							<span style={p.statusStyle}>{p.status}</span>
						</div>
						<div class="mt-0.5 text-[12.5px] text-[#8A8FA3]">{p.role} · {p.dept}</div>
					</div>
				</div>
				<div class="mb-[15px] flex flex-wrap gap-1.5">
					<span
						class="rounded-[7px] bg-[#F4F5FA] px-2.5 py-1 text-[11.5px] font-medium text-[#5A5F72]"
						>{p.channels}</span
					>
					<span
						class="rounded-[7px] bg-[#F4F5FA] px-2.5 py-1 text-[11.5px] font-medium text-[#5A5F72]"
						>{p.lang}</span
					>
					<span
						class="rounded-[7px] bg-[#F4F5FA] px-2.5 py-1 text-[11.5px] font-medium text-[#5A5F72]"
						>{p.model}</span
					>
				</div>
				<div class="flex justify-between border-t border-[#F1F2F8] pt-[14px]">
					<div>
						<div class="text-[11px] text-[#8A8FA3]">Active sessions</div>
						<div class="text-base font-bold">{p.active}</div>
					</div>
					<div class="text-right">
						<div class="text-[11px] text-[#8A8FA3]">Resolution rate</div>
						<div class="text-base font-bold" style="color: {p.accent}">{p.res}</div>
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>

<Dialog.Root bind:open={builderOpen}>
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-40 bg-black/20 backdrop-blur-md transition-all" />
		<Dialog.Content
			class="fixed inset-4 z-50 flex flex-col overflow-hidden rounded-[20px] border border-white/20 bg-white/95 shadow-[0_40px_80px_rgba(0,0,0,0.2)] backdrop-blur-3xl outline-none sm:inset-10 lg:inset-20"
		>
			<div
				class="flex h-[60px] shrink-0 items-center gap-[14px] border-b border-[#E7E8F1] bg-white px-6"
			>
				<div
					class="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#EC5BAE] to-[#C0338A]"
				>
					<svg width="19" height="19" viewBox="0 0 24 24" fill="none"
						><path
							d="M6 5.5 L14.5 18.5"
							stroke="#fff"
							stroke-width="3.4"
							stroke-linecap="round"
						/><path
							d="M17 5.5 C 12 11 10 14 7.5 18.5"
							stroke="#fff"
							stroke-width="3.4"
							stroke-linecap="round"
						/></svg
					>
				</div>
				<div>
					<div class="text-[15px] font-bold tracking-[-0.2px]">Create Persona</div>
					<div class="text-xs text-[#8A8FA3]">
						Step {builderStep + 1} of 9 · {STEPS[builderStep]}
					</div>
				</div>
				<div class="ml-auto flex items-center gap-2.5">
					<span class="text-[12.5px] text-[#8A8FA3]">Draft saved</span>
					<Dialog.Close
						aria-label="Close"
						class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-black/10 bg-white/40 shadow-sm transition-colors hover:bg-white/60"
					>
						<svg
							width="17"
							height="17"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#5A5F72"
							stroke-width="2"
							stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg
						>
					</Dialog.Close>
				</div>
			</div>

			<div class="grid min-h-0 flex-1 grid-cols-[250px_1fr]">
				<div
					class="flex flex-col gap-[3px] overflow-y-auto border-r border-black/5 bg-white/30 px-3.5 py-[18px]"
				>
					{#each STEPS as stepName, i}
						<button
							onclick={() => (builderStep = i)}
							class="flex cursor-pointer items-center gap-[11px] rounded-[10px] border-none px-3 py-2.5 text-left text-[13.5px] {i ===
							builderStep
								? 'bg-pink/10 font-semibold text-pink'
								: i < builderStep
									? 'bg-white font-medium text-[#3a3f57] hover:bg-gray-50'
									: 'bg-white font-medium text-[#9296AB] hover:bg-gray-50'}"
						>
							<div
								class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold {i ===
								builderStep
									? 'bg-pink text-white'
									: i < builderStep
										? 'bg-green text-white'
										: 'bg-[#EDEEF5] text-[#9296AB]'}"
							>
								{i + 1}
							</div>
							{stepName}
						</button>
					{/each}
				</div>

				<div class="overflow-y-auto px-10 pt-[30px] pb-[60px]">
					<div class="max-w-[640px]">
						{#if builderStep === 0}
							<h2 class="m-0 mb-1.5 text-[21px] font-bold">Identity</h2>
							<p class="m-0 mb-[26px] text-[14px] text-[#5A5F72]">
								Give your persona a name, role and personality anchor.
							</p>
							<div class="mb-[18px] grid grid-cols-2 gap-[18px]">
								<div>
									<label for="persona-name" class="mb-[7px] block text-[12.5px] font-semibold"
										>Persona name</label
									>
									<input
										id="persona-name"
										value="Maya"
										class="w-full rounded-[10px] border border-[#E1E2ED] px-[13px] py-[11px] text-sm outline-none focus:border-pink"
									/>
								</div>
								<div>
									<label for="persona-role" class="mb-[7px] block text-[12.5px] font-semibold"
										>Role</label
									>
									<input
										id="persona-role"
										value="Customer Support"
										class="w-full rounded-[10px] border border-[#E1E2ED] px-[13px] py-[11px] text-sm outline-none focus:border-pink"
									/>
								</div>
								<div>
									<label for="persona-dept" class="mb-[7px] block text-[12.5px] font-semibold"
										>Department</label
									>
									<input
										id="persona-dept"
										value="Support"
										class="w-full rounded-[10px] border border-[#E1E2ED] px-[13px] py-[11px] text-sm outline-none focus:border-pink"
									/>
								</div>
								<div>
									<label for="persona-langs" class="mb-[7px] block text-[12.5px] font-semibold"
										>Supported languages</label
									>
									<input
										id="persona-langs"
										value="English, Spanish"
										class="w-full rounded-[10px] border border-[#E1E2ED] px-[13px] py-[11px] text-sm outline-none focus:border-pink"
									/>
								</div>
							</div>
							<div class="mb-[18px]">
								<label for="persona-greeting" class="mb-[7px] block text-[12.5px] font-semibold"
									>Greeting</label
								>
								<textarea
									id="persona-greeting"
									class="min-h-[70px] w-full resize-y rounded-[10px] border border-[#E1E2ED] px-[13px] py-[11px] text-sm outline-none focus:border-pink"
									>Thanks for calling XIFI support, this is Maya. How can I help you today?</textarea
								>
							</div>
						{:else}
							<h2 class="m-0 mb-1.5 text-[21px] font-bold">{STEPS[builderStep]}</h2>
							<p class="m-0 mb-[26px] text-[14px] text-[#5A5F72]">
								Configure settings for this section.
							</p>

							<div
								class="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E1E2ED] py-12 text-[#8A8FA3]"
							>
								<svg
									width="32"
									height="32"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.5"
									stroke-linecap="round"
									stroke-linejoin="round"
									class="mb-3"
									><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line
										x1="8"
										y1="12"
										x2="16"
										y2="12"
									/></svg
								>
								<span>More configuration options are available in the full product.</span>
							</div>
						{/if}
					</div>
				</div>
			</div>

			<div
				class="flex h-[66px] shrink-0 items-center border-t border-black/5 bg-white/50 px-6 backdrop-blur-md"
			>
				<button
					onclick={() => (builderStep = Math.max(0, builderStep - 1))}
					class="cursor-pointer rounded-[10px] border border-black/10 bg-white/60 px-[18px] py-2.5 text-[13.5px] font-semibold text-[#5A5F72] shadow-sm hover:bg-white/80"
				>
					Back
				</button>
				<div class="ml-auto flex gap-2.5">
					<Dialog.Close
						class="cursor-pointer rounded-[10px] border border-black/10 bg-white/60 px-[18px] py-2.5 text-[13.5px] font-semibold text-[#5A5F72] shadow-sm hover:bg-white/80"
					>
						Save draft
					</Dialog.Close>
					{#if builderStep === 8}
						<Dialog.Close
							onclick={() =>
								setTimeout(() => {
									builderStep = 0;
								}, 300)}
							class="cursor-pointer rounded-[10px] border-none bg-pink px-[22px] py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_14px_-5px_rgba(216,63,155,0.7)] hover:bg-[#c22f88]"
						>
							Deploy persona
						</Dialog.Close>
					{:else}
						<button
							onclick={() => (builderStep = Math.min(8, builderStep + 1))}
							class="cursor-pointer rounded-[10px] border-none bg-pink px-[22px] py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_14px_-5px_rgba(216,63,155,0.7)] hover:bg-[#c22f88]"
						>
							Continue
						</button>
					{/if}
				</div>
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
