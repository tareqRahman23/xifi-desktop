<script lang="ts">
	import { AUTO, COLORS } from '$lib/data.svelte';
	import { staggerEntrance } from '$lib/animations';
	import { Dialog } from 'bits-ui';

	let autoOn = $state<Record<string, boolean>>({
		r1: true,
		r2: true,
		r3: false,
		r4: true,
		r5: true,
		r6: false
	});

	let automations = $derived(
		AUTO.map((a) => ({
			key: a[0] as string,
			name: a[1] as string,
			trigger: a[2] as string,
			action: a[3] as string,
			runs: (a[4] as number).toLocaleString(),
			accent: a[5] as string
		}))
	);

	function toggle(key: string) {
		autoOn[key] = !autoOn[key];
	}
</script>

<div class="max-w-[1300px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[20px] flex flex-wrap items-center justify-between gap-[14px]">
		<div>
			<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Automations</h1>
			<p class="m-0 text-[14px] text-[#5A5F72]">
				Trigger-based rules that run across every conversation
			</p>
		</div>
		<Dialog.Root>
			<Dialog.Trigger
				class="flex cursor-pointer items-center gap-[7px] rounded-[9px] border-none bg-pink px-[15px] py-[9px] text-[13px] font-semibold text-white shadow-[0_6px_14px_-5px_rgba(216,63,155,0.7)] transition-transform hover:scale-105"
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#fff"
					stroke-width="2.2"
					stroke-linecap="round"
				>
					<path d="M12 5v14M5 12h14" />
				</svg>
				New rule
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
				<Dialog.Content
					class="fixed top-1/2 left-1/2 z-50 w-full max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
				>
					<Dialog.Title class="mb-1 text-[18px] font-bold tracking-[-0.3px]"
						>Create New Automation</Dialog.Title
					>
					<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
						Define a trigger and action to automate your workflow.
					</Dialog.Description>

					<div class="flex flex-col gap-4">
						<div class="flex flex-col gap-1.5">
							<label for="ruleName" class="text-[13px] font-medium text-[#3a3f57]">Rule Name</label>
							<input
								id="ruleName"
								type="text"
								placeholder="e.g., Auto-assign urgent tickets"
								class="w-full rounded-[9px] border border-white/60 bg-white/50 px-3 py-2 text-[13px] text-ink transition-colors outline-none focus:border-pink/50 focus:bg-white"
							/>
						</div>
						<div class="flex gap-4">
							<div class="flex flex-1 flex-col gap-1.5">
								<label for="trigger" class="text-[13px] font-medium text-[#3a3f57]"
									>When (Trigger)</label
								>
								<select
									id="trigger"
									class="w-full rounded-[9px] border border-white/60 bg-white/50 px-3 py-2 text-[13px] text-ink transition-colors outline-none focus:border-pink/50 focus:bg-white"
								>
									<option>New conversation started</option>
									<option>Customer sentiment drops</option>
									<option>Message contains keyword</option>
								</select>
							</div>
							<div class="flex flex-1 flex-col gap-1.5">
								<label for="action" class="text-[13px] font-medium text-[#3a3f57]"
									>Do (Action)</label
								>
								<select
									id="action"
									class="w-full rounded-[9px] border border-white/60 bg-white/50 px-3 py-2 text-[13px] text-ink transition-colors outline-none focus:border-pink/50 focus:bg-white"
								>
									<option>Escalate to human</option>
									<option>Send auto-reply</option>
									<option>Add tag</option>
								</select>
							</div>
						</div>
					</div>

					<div class="mt-6 flex justify-end gap-3">
						<Dialog.Close
							class="cursor-pointer rounded-[9px] border border-black/5 bg-white/50 px-4 py-2 text-[13px] font-semibold text-[#5A5F72] hover:bg-white/80"
						>
							Cancel
						</Dialog.Close>
						<Dialog.Close
							class="cursor-pointer rounded-[9px] border-none bg-pink px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-105"
						>
							Create Rule
						</Dialog.Close>
					</div>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	</div>
	<div class="flex flex-col gap-[12px]">
		{#each automations as a, i}
			<div
				use:staggerEntrance={{ delay: i * 0.1 }}
				class="flex items-center gap-[18px] rounded-[14px] border border-white/40 bg-white/50 px-[18px] py-[16px] shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-all hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)]"
			>
				<div class="w-1 shrink-0 self-stretch rounded-full" style="background:{a.accent};"></div>
				<div class="min-w-0 flex-1">
					<div class="mb-1.5 text-[14.5px] font-semibold">{a.name}</div>
					<div class="flex flex-wrap items-center gap-2 text-[12.5px]">
						<span class="text-[#8A8FA3]">WHEN</span>
						<span
							class="rounded-[7px] border border-black/5 bg-white/40 px-[9px] py-[3px] font-medium text-[#3a3f57]"
							>{a.trigger}</span
						>
						<svg
							width="15"
							height="15"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#c9ccdd"
							stroke-width="2.4"
							stroke-linecap="round"
						>
							<path d="M5 12h14M13 6l6 6-6 6" />
						</svg>
						<span class="text-[#8A8FA3]">DO</span>
						<span
							class="rounded-[7px] border border-black/5 bg-white/40 px-[9px] py-[3px] font-medium text-[#3a3f57]"
							>{a.action}</span
						>
					</div>
				</div>
				<div class="shrink-0 text-right">
					<div class="text-[16px] font-bold">{a.runs}</div>
					<div class="text-[11px] text-[#8A8FA3]">runs / 30d</div>
				</div>
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div
					onclick={() => toggle(a.key)}
					class="relative h-[23px] w-[40px] shrink-0 cursor-pointer rounded-full transition-colors duration-200"
					style="background:{autoOn[a.key] ? COLORS.green : '#d5d7e3'};"
				>
					<div
						class="absolute top-[2.5px] h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-all duration-200"
						style="left:{autoOn[a.key] ? '19px' : '2.5px'};"
					></div>
				</div>
			</div>
		{/each}
	</div>
</div>
