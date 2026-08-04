<script lang="ts">
	import { BILL_METERS, BILL_COST, INV, COLORS } from '$lib/data.svelte';
	import { staggerEntrance } from '$lib/animations';
	import { Dialog } from 'bits-ui';

	let billMeters = $derived(
		BILL_METERS.map((m) => ({
			name: m[0] as string,
			used: m[1] as string,
			cap: m[2] as string,
			pct: m[3] + '%',
			color: m[4] as string
		}))
	);

	let billCost = $derived(
		BILL_COST.map((c) => ({
			name: c[0] as string,
			val: c[1] as string,
			color: c[2] as string
		}))
	);

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let invoices = $derived(
		INV.map((r) => ({
			id: r[0] as string,
			period: r[1] as string,
			amount: r[2] as string,
			status: r[3] as string,
			statusStyle: badge(COLORS.green)
		}))
	);
</script>

<div class="max-w-[1400px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[18px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Usage &amp; Billing</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">Current cycle · Jul 1 – Jul 31, 2026</p>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-[1fr_2fr] items-start gap-[16px]">
		<div
			use:staggerEntrance={{ delay: 0.1, y: 30 }}
			class="rounded-[16px] bg-gradient-to-br from-[#101239] to-[#26295a] p-[22px] text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]"
		>
			<div class="mb-[6px] text-[12px] text-[#a6abcf]">Current plan</div>
			<div class="mb-[2px] text-[22px] font-bold">Scale</div>
			<div class="mb-[18px] text-[13px] text-[#c3c7e4]">$3,900 / mo base + usage</div>
			<div class="mb-[4px] text-[12px] text-[#a6abcf]">Projected this cycle</div>
			<div class="mb-[20px] text-[34px] font-bold tracking-[-1px]">$4,792.00</div>
			
			<Dialog.Root>
				<Dialog.Trigger
					class="w-full cursor-pointer rounded-[10px] border-none bg-pink p-[10px] text-[13px] font-semibold text-white transition-transform hover:scale-[1.02]"
				>
					Manage plan
				</Dialog.Trigger>
				<Dialog.Portal>
					<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
					<Dialog.Content
						class="fixed top-1/2 left-1/2 z-50 w-full max-w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
					>
						<Dialog.Title class="mb-1 text-[18px] font-bold tracking-[-0.3px]"
							>Manage Plan</Dialog.Title
						>
						<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
							You are currently on the <strong class="text-ink">Scale</strong> plan.
						</Dialog.Description>

						<div class="mb-4 rounded-[12px] border border-black/10 bg-white/50 p-4">
							<div class="mb-1 text-[14px] font-semibold text-[#3a3f57]">Scale</div>
							<div class="text-[13px] text-[#5A5F72] mb-3">$3,900 / mo base</div>
							<ul class="text-[12.5px] text-[#3a3f57] space-y-1.5 ml-4 list-disc mb-4">
								<li>Up to 20,000 AI voice minutes</li>
								<li>Up to 100,000 text messages</li>
								<li>10 agent seats included</li>
								<li>Standard SLA (99.9%)</li>
							</ul>
							<div class="text-[12px] font-semibold text-pink">Current Plan</div>
						</div>

						<div class="mb-6 rounded-[12px] border border-[#2F63F530] bg-[#2F63F505] p-4">
							<div class="mb-1 text-[14px] font-semibold text-[#2F63F5]">Enterprise</div>
							<div class="text-[13px] text-[#5A5F72] mb-3">Custom pricing</div>
							<ul class="text-[12.5px] text-[#3a3f57] space-y-1.5 ml-4 list-disc mb-4">
								<li>Unlimited AI usage</li>
								<li>Unlimited agent seats</li>
								<li>Dedicated success manager</li>
								<li>Custom SLA (99.99%)</li>
							</ul>
							<button class="w-full cursor-pointer rounded-[8px] bg-[#2F63F5] p-[8px] text-[12.5px] font-semibold text-white transition-opacity hover:opacity-90">
								Contact Sales to Upgrade
							</button>
						</div>

						<div class="flex justify-end gap-2">
							<Dialog.Close
								class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-4 py-2 text-[13px] font-semibold text-[#5A5F72] transition-colors hover:bg-gray-50"
							>
								Close
							</Dialog.Close>
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</div>

		<div class="flex flex-col gap-[16px]">
			<div
				use:staggerEntrance={{ delay: 0.2, y: 30 }}
				class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
			>
				<div class="mb-[16px] text-[15px] font-semibold">Usage this cycle</div>
				<div class="grid grid-cols-2 gap-x-[24px] gap-y-[16px]">
					{#each billMeters as m}
						<div>
							<div class="mb-[5px] flex justify-between text-[12.5px]">
								<span class="font-medium text-[#3a3f57]">{m.name}</span>
								<span class="text-[#8A8FA3]">{m.used} / {m.cap}</span>
							</div>
							<div class="h-[7px] overflow-hidden rounded-full bg-black/5">
								<div class="h-full rounded-full" style="background:{m.color}; width:{m.pct};"></div>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<div
				use:staggerEntrance={{ delay: 0.3, y: 30 }}
				class="rounded-[16px] border border-white/40 bg-white/50 p-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
			>
				<div class="mb-[14px] text-[15px] font-semibold">Cost breakdown</div>
				<div class="flex flex-col gap-[11px]">
					{#each billCost as c}
						<div class="flex items-center gap-[11px]">
							<span class="h-[10px] w-[10px] shrink-0 rounded-[3px]" style="background:{c.color};"
							></span>
							<span class="flex-1 text-[13px] text-[#3a3f57]">{c.name}</span>
							<span class="text-[13px] font-semibold">{c.val}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>

	<div
		use:staggerEntrance={{ delay: 0.4, y: 30 }}
		class="mt-[16px] overflow-hidden rounded-[16px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
	>
		<div class="border-b border-white/20 bg-white/30 px-[20px] py-[16px] text-[15px] font-semibold">
			Invoices
		</div>
		{#each invoices as v}
			<div
				class="grid grid-cols-[130px_1fr_120px_90px_80px] items-center gap-[12px] border-b border-black/5 px-[20px] py-[13px]"
			>
				<div class="font-mono text-[12.5px] text-[#3a3f57]">{v.id}</div>
				<div class="text-[13.5px] text-[#5A5F72]">{v.period}</div>
				<div class="text-[13.5px] font-semibold">{v.amount}</div>
				<div><span style={v.statusStyle}>{v.status}</span></div>
				<div
					class="cursor-pointer text-[12.5px] font-semibold text-[#2F63F5] transition-opacity hover:opacity-80"
				>
					Download
				</div>
			</div>
		{/each}
	</div>
</div>
