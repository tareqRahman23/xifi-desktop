<script lang="ts">
	import { COPILOT_MACROS, COPILOT_HISTORY, COLORS } from '$lib/data.svelte';
	import { staggerEntrance } from '$lib/animations';
	import { Tooltip } from 'bits-ui';
</script>

<div class="max-w-[1120px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[20px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Agent Copilot</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">
			Ask anything about customers, policies and live conversations
		</p>
	</div>
	<div class="grid grid-cols-[1.5fr_1fr] items-start gap-4">
		<div
			use:staggerEntrance={{ delay: 0.1, y: 30 }}
			class="flex min-h-[440px] flex-col overflow-hidden rounded-[16px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			<div class="flex flex-1 flex-col gap-4 p-[22px]">
				<div
					class="max-w-[80%] self-end rounded-[14px] rounded-br-[4px] bg-pink px-[14px] py-[11px] text-[13.5px] text-white"
				>
					What's the refund policy for premier customers past 30 days?
				</div>
				<div class="max-w-[88%] self-start">
					<div class="mb-1.5 flex items-center gap-[7px]">
						<div
							class="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] bg-gradient-to-br from-violet to-blue"
						>
							<svg
								width="13"
								height="13"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#fff"
								stroke-width="2"
							>
								<path d="M12 3l1.7 4.6L18.5 9l-4.8 1.4L12 15l-1.7-4.6L5.5 9l4.8-1.4z" />
							</svg>
						</div>
						<span class="text-[12px] font-bold text-violet">Copilot</span>
					</div>
					<div
						class="rounded-[14px] rounded-bl-[4px] border border-[#EDEEF5] bg-[#F8F9FC] px-[16px] py-[14px] text-[13.5px] leading-[1.6] text-[#2a2e44]"
					>
						Premier customers can request a refund up to <strong>45 days</strong> after delivery
						(vs. 30 for standard). Refunds over $500 require supervisor approval. For shipment
						delays beyond 7 days, you may also offer an expedited replacement under Compensation
						Policy §2.1.
						<div class="mt-3 flex gap-2">
							<span
								class="rounded-[7px] bg-green/10 px-[9px] py-1 text-[11.5px] font-semibold text-[#0f8a51]"
							>
								Source: Refund Policy §4.2
							</span>
							<span
								class="rounded-[7px] bg-green/10 px-[9px] py-1 text-[11.5px] font-semibold text-[#0f8a51]"
							>
								Compensation §2.1
							</span>
						</div>
					</div>
				</div>
			</div>
			<div class="flex items-center gap-[10px] border-t border-black/5 bg-white/40 p-[20px]">
				<input
					type="text"
					placeholder="Ask Copilot…"
					class="flex-1 rounded-[11px] border border-[#E1E2ED] bg-white/60 px-[14px] py-[11px] text-[13.5px] outline-none placeholder:text-[#8A8FA3] focus:border-pink"
				/>
				<Tooltip.Root>
					<Tooltip.Trigger
						class="flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[11px] border-none bg-pink transition-transform hover:scale-105"
					>
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#fff"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
						</svg>
					</Tooltip.Trigger>
					<Tooltip.Content
						class="z-50 rounded-md bg-black px-3 py-1.5 text-xs text-white shadow-md"
					>
						Send message
						<Tooltip.Arrow class="fill-black" />
					</Tooltip.Content>
				</Tooltip.Root>
			</div>
		</div>
		<div class="flex flex-col gap-4">
			<div
				use:staggerEntrance={{ delay: 0.2, y: 30 }}
				class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
			>
				<div class="mb-[14px] text-[14px] font-bold">Quick actions</div>
				<div class="flex flex-col gap-2">
					{#each COPILOT_MACROS as m}
						<div
							class="flex cursor-pointer items-center gap-[11px] rounded-[11px] border border-[#EDEEF5] px-[13px] py-[11px] transition-colors hover:border-pink hover:bg-pink/5"
						>
							<div
								class="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-violet/10 text-violet"
							>
								<svg
									width="15"
									height="15"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
								>
									<path d="M12 3l1.7 4.6L18.5 9l-4.8 1.4L12 15l-1.7-4.6L5.5 9l4.8-1.4z" />
								</svg>
							</div>
							<div>
								<div class="text-[13px] font-semibold">{m[0]}</div>
								<div class="text-[11.5px] text-[#8A8FA3]">{m[1]}</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
			<div
				use:staggerEntrance={{ delay: 0.3, y: 30 }}
				class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
			>
				<div class="mb-[12px] text-[14px] font-bold">Recent</div>
				<div class="flex flex-col gap-[9px]">
					{#each COPILOT_HISTORY as h}
						<div
							class="cursor-pointer border-l-2 border-[#EDEEF5] pl-[14px] text-[13px] leading-[1.4] text-[#5A5F72] transition-colors hover:border-pink hover:text-[#101239]"
						>
							{h}
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>
