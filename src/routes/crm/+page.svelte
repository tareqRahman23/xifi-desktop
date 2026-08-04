<script lang="ts">
	import { TICKETS_DATA, COLORS } from '$lib/data.svelte';
	import { Dialog } from 'bits-ui';

	const crmTabs = ['All', 'Open', 'Escalated', 'AI Resolved', 'Awaiting Customer'];
	let activeTab = $state('All');
	let activeTicketId = $state('48291');

	const stColor = (x: string) =>
		({
			Escalated: COLORS.coral,
			Resolved: COLORS.green,
			Open: COLORS.amber,
			'AI Resolved': COLORS.blue,
			'Awaiting Customer': COLORS.faint
		})[x] || COLORS.faint;
	const priColor = (x: string) =>
		({ High: COLORS.red, Medium: COLORS.amber, Low: COLORS.green })[x] || COLORS.faint;

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let tickets = $derived(
		TICKETS_DATA.filter((r) => activeTab === 'All' || r[5] === activeTab).map((r) => ({
			id: r[0] as string,
			customer: r[1] as string,
			source: r[2] as string,
			priority: r[3] as string,
			owner: r[4] as string,
			status: r[5] as string,
			sla: r[6] as string,
			subj: r[7] as string,
			statusStyle: badge(stColor(r[5] as string)),
			priStyle: badge(priColor(r[3] as string))
		}))
	);

	let activeTicket = $derived(tickets.find((t) => t.id === activeTicketId) || tickets[0] || {});

	const tActC = (c: string, label: string, solid: boolean) => ({
		label,
		style:
			`padding:8px 13px;border-radius:9px;font-size:12.5px;font-weight:600;cursor:pointer;` +
			(solid
				? `background:${c};color:#fff;border:none;`
				: `background:#fff;color:#5A5F72;border:1px solid #E7E8F1;`)
	});

	const ticketActions = [
		tActC(COLORS.pink, 'Send reply', true),
		tActC('', 'Escalate', false),
		tActC('', 'Assign', false),
		tActC('', 'Generate summary', false),
		tActC('', 'Sync to CRM', false)
	];
</script>

<div class="max-w-[1520px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[18px] flex flex-wrap items-center justify-between gap-5">
		<div>
			<h1 class="m-0 mb-1 text-2xl font-bold tracking-[-0.3px]">CRM & Tickets</h1>
			<p class="m-0 text-[14px] text-[#5A5F72]">
				Unified queue across Zendesk, Salesforce & Freshdesk
			</p>
		</div>
		<div class="flex flex-wrap gap-2">
			{#each crmTabs as t}
				<button
					onclick={() => (activeTab = t)}
					class="cursor-pointer rounded-[9px] border px-[15px] py-[7px] text-[13px] font-semibold {t ===
					activeTab
						? 'border-ink bg-ink text-white'
						: 'border-[#E7E8F1] bg-white text-[#5A5F72]'}"
				>
					{t}
				</button>
			{/each}
		</div>
	</div>

	<div class="grid grid-cols-1 items-start gap-4">
		<div class="overflow-hidden rounded-2xl border border-[#EAEBF3] bg-white">
			<div
				class="hidden md:grid grid-cols-[78px_1.4fr_100px_84px_1fr] gap-3 border-b border-[#EEEFF6] bg-[#FAFAFD] px-5 py-[13px] text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase"
			>
				<div>Ticket</div>
				<div>Customer / Subject</div>
				<div>Source</div>
				<div>Priority</div>
				<div>Status</div>
			</div>
			{#each tickets as t}
				<Dialog.Root>
					<Dialog.Trigger
						class="w-full text-left cursor-pointer border-b border-[#F1F2F8] hover:bg-[#FAFAFD] bg-white transition-colors"
						onclick={() => (activeTicketId = t.id)}
					>
						<div class="flex flex-col md:grid md:grid-cols-[78px_1.4fr_100px_84px_1fr] items-start md:items-center gap-1.5 md:gap-3 px-5 py-[13px]">
							<div class="flex items-center gap-2">
								<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Ticket:</div>
								<div class="font-mono text-xs font-semibold text-pink">#{t.id}</div>
							</div>
							<div class="min-w-0 w-full">
								<div class="text-[13.5px] font-semibold">{t.customer}</div>
								<div class="overflow-hidden text-xs text-ellipsis whitespace-nowrap text-[#8A8FA3]">
									{t.subj}
								</div>
							</div>
							<div class="hidden md:block text-[12.5px] text-[#3a3f57]">{t.source}</div>
							<div class="flex items-center gap-2 md:block">
								<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Priority:</div>
								<span style={t.priStyle}>{t.priority}</span>
							</div>
							<div class="flex items-center gap-2 md:block">
								<div class="md:hidden text-[11px] font-bold text-[#8A8FA3] uppercase">Status:</div>
								<span style={t.statusStyle}>{t.status}</span>
							</div>
						</div>
					</Dialog.Trigger>
					<Dialog.Portal>
						<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
						<Dialog.Content
							class="fixed top-1/2 left-1/2 z-50 w-full max-w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-0 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
						>
							<div class="border-b border-[#EEEFF6] px-6 py-5">
								<div class="mb-2 flex items-center justify-between">
									<div class="flex items-center gap-2.5">
										<span class="font-mono text-[13px] font-bold text-pink">#{t.id}</span>
										<span style={t.statusStyle}>{t.status}</span>
										<span style={t.priStyle}>{t.priority}</span>
									</div>
									<Dialog.Close class="rounded-full p-1 hover:bg-black/5 text-[#8A8FA3] transition-colors cursor-pointer">
										<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
									</Dialog.Close>
								</div>
								<div class="text-[18px] font-bold tracking-[-0.3px]">{t.subj}</div>
							</div>
							<div class="grid grid-cols-2 gap-[14px] border-b border-[#EEEFF6] px-6 py-5 bg-white/40">
								<div>
									<div class="mb-[3px] text-[11px] font-bold uppercase text-[#8A8FA3]">Customer</div>
									<div class="text-[13.5px] font-semibold">{t.customer}</div>
								</div>
								<div>
									<div class="mb-[3px] text-[11px] font-bold uppercase text-[#8A8FA3]">Source</div>
									<div class="text-[13.5px] font-semibold">{t.source}</div>
								</div>
								<div>
									<div class="mb-[3px] text-[11px] font-bold uppercase text-[#8A8FA3]">Owner</div>
									<div class="text-[13.5px] font-semibold">{t.owner}</div>
								</div>
								<div>
									<div class="mb-[3px] text-[11px] font-bold uppercase text-[#8A8FA3]">SLA remaining</div>
									<div class="text-[13.5px] font-semibold text-coral">{t.sla}</div>
								</div>
							</div>
							<div class="px-6 py-5">
								<div class="mb-2 text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase">
									AI-generated summary
								</div>
								<div
									class="mb-5 rounded-xl border border-[#2F63F520] bg-[#2F63F50a] px-[15px] py-[13px] text-[13px] leading-relaxed text-[#3a3f57]"
								>
									Customer's replacement part has been delayed at the carrier hub for 12 days. Recommends
									issuing a refund or expedited replacement under Compensation Policy §2.1. Payment status
									verified; refund pre-approved by supervisor.
								</div>
								<div class="flex flex-wrap gap-2 justify-end">
									{#each ticketActions as a}
										<button style={a.style} class="hover:brightness-95">{a.label}</button>
									{/each}
								</div>
							</div>
						</Dialog.Content>
					</Dialog.Portal>
				</Dialog.Root>
			{/each}
		</div>
	</div>
</div>
