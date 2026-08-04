<script lang="ts">
	import { CONV, COLORS } from '$lib/data.svelte';
	import { staggerEntrance } from '$lib/animations';
	import { Dialog } from 'bits-ui';

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	const chanC = (x: string) => (x === 'Voice' ? COLORS.violet : COLORS.blue);
	const sentC = (x: string) =>
		({
			Positive: COLORS.green,
			Neutral: COLORS.faint,
			Negative: COLORS.coral,
			Frustrated: COLORS.coral
		})[x] || COLORS.faint;
	const convStatusC: Record<string, string> = {
		Escalated: COLORS.coral,
		'AI Resolved': COLORS.green,
		'AI Active': COLORS.blue,
		Awaiting: COLORS.faint
	};

	let conversations = $derived(
		CONV.map((r) => ({
			id: r[0] as string,
			customer: r[1] as string,
			channel: r[2] as string,
			persona: r[3] as string,
			intent: r[4] as string,
			msgs: r[5] as number,
			sentiment: r[6] as string,
			status: r[7] as string,
			last: r[8] as string,
			preview: r[9] as string,
			chanStyle: badge(chanC(r[2] as string)),
			sentStyle: badge(sentC(r[6] as string)),
			statusStyle: badge(convStatusC[r[7] as string])
		}))
	);
</script>

<div class="max-w-[1520px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[18px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Conversations</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">
			Every AI and human conversation across all channels
		</p>
	</div>
	<div
		use:staggerEntrance={{ delay: 0.1, y: 30 }}
		class="overflow-hidden rounded-[20px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
	>
		<div
			class="hidden md:grid grid-cols-[96px_1.5fr_82px_92px_66px_1fr_1fr_86px] gap-3 border-b border-white/20 bg-white/30 px-[20px] py-[13px] text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase"
		>
			<div>ID</div>
			<div>Customer / Preview</div>
			<div>Channel</div>
			<div>Persona</div>
			<div>Msgs</div>
			<div>Sentiment</div>
			<div>Status</div>
			<div>Last</div>
		</div>
		{#each conversations as c}
			<Dialog.Root>
				<Dialog.Trigger
					class="w-full text-left cursor-pointer border-b border-black/5 transition-colors hover:bg-white/60"
				>
					<div
						class="flex flex-col md:grid md:grid-cols-[96px_1.5fr_82px_92px_66px_1fr_1fr_86px] items-start md:items-center gap-1.5 md:gap-3 px-[20px] py-[13px]"
					>
						<div class="flex items-center gap-2">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">ID:</div>
							<div class="font-mono text-[12px] font-medium text-[#3a3f57]">{c.id}</div>
						</div>
						<div class="min-w-0 w-full">
							<div class="text-[13.5px] font-semibold">{c.customer}</div>
							<div class="overflow-hidden text-[12px] text-ellipsis whitespace-nowrap text-[#8A8FA3]">
								{c.preview}
							</div>
						</div>
						<div class="hidden md:block"><span style={c.chanStyle}>{c.channel}</span></div>
						<div class="hidden md:block text-[13px] font-medium">{c.persona}</div>
						<div class="flex items-center gap-2 md:block">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Msgs:</div>
							<div class="text-[13px] text-[#3a3f57]">{c.msgs}</div>
						</div>
						<div class="hidden md:block"><span style={c.sentStyle}>{c.sentiment}</span></div>
						<div class="flex items-center gap-2 md:block">
							<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Status:</div>
							<span style={c.statusStyle}>{c.status}</span>
						</div>
						<div class="hidden md:block text-[12px] text-[#8A8FA3]">{c.last}</div>
					</div>
				</Dialog.Trigger>
				<Dialog.Portal>
					<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
					<Dialog.Content
						class="fixed top-1/2 left-1/2 z-50 w-full max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
					>
						<Dialog.Title class="mb-1 flex items-center gap-2 text-[18px] font-bold tracking-[-0.3px]">
							Conversation Details
							<span style={c.statusStyle}>{c.status}</span>
						</Dialog.Title>
						<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
							Overview of interaction with {c.customer}.
						</Dialog.Description>

						<div class="grid grid-cols-2 gap-4 mb-5 rounded-[12px] border border-black/10 bg-white/50 p-4">
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Messages</div>
								<div class="text-[13.5px] font-semibold">{c.msgs}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Channel</div>
								<div class="text-[13.5px] font-semibold">{c.channel}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">AI Persona</div>
								<div class="text-[13.5px] font-semibold">{c.persona}</div>
							</div>
							<div>
								<div class="text-[11px] font-semibold text-[#8A8FA3] uppercase mb-1">Sentiment</div>
								<div class="text-[13.5px] font-semibold">{c.sentiment}</div>
							</div>
						</div>

						<div class="mb-5">
							<div class="text-[13px] font-semibold mb-2">Message Preview</div>
							<div class="rounded-[11px] border border-black/10 bg-white/50 p-3 text-[13px] text-[#3a3f57] italic">
								"{c.preview}"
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
								View Workspace
							</a>
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		{/each}
	</div>
</div>
