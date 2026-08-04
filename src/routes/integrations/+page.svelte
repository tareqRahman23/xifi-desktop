<script lang="ts">
	import { INTG, COLORS } from '$lib/data.svelte';
	import { staggerEntrance, tilt3D } from '$lib/animations';
	import { DropdownMenu } from 'bits-ui';

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let integrations = $derived(
		INTG.map((i, idx) => ({
			name: i[0] as string,
			cat: i[1] as string,
			status: i[2] as string,
			detail: i[3] as string,
			dot: i[4] as string,
			initial: (i[0] as string)[0],
			statusStyle: badge(i[4] as string),
			connected: i[2] === 'Connected' || i[2] === 'Syncing',
			syncing: i[2] === 'Syncing',
			avatarStyle: `width:42px;height:42px;border-radius:11px;background:${i[4]}1a;color:${i[4]};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;flex:0 0 42px;`,
			btnLabel:
				i[2] === 'Connected' || i[2] === 'Syncing'
					? 'Manage'
					: i[2] === 'Error'
						? 'Reconnect'
						: 'Connect',
			btnStyle:
				`margin-top:14px;width:100%;padding:8px;border-radius:9px;font-size:12.5px;font-weight:600;cursor:pointer;` +
				(i[2] === 'Connected' || i[2] === 'Syncing'
					? 'background:rgba(255,255,255,0.4);border:1px solid rgba(255,255,255,0.2);color:#5A5F72;'
					: i[2] === 'Error'
						? `background:${COLORS.red};border:none;color:#fff;`
						: `background:${COLORS.ink};border:none;color:#fff;`)
		}))
	);
</script>

<div class="max-w-[1440px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[20px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Integrations</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">
			Connect XIFI to your CRM, telephony, messaging and knowledge stack
		</p>
	</div>
	<div class="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[16px]">
		{#each integrations as i, idx}
			<div
				use:staggerEntrance={{ delay: idx * 0.05 }}
				use:tilt3D
				class="rounded-[16px] border border-white/40 bg-white/50 p-[18px] shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-transform"
			>
				<div class="mb-[12px] flex items-center gap-[12px]">
					<div style={i.avatarStyle}>{i.initial}</div>
					<div class="min-w-0 flex-1">
						<div class="text-[15px] font-semibold">{i.name}</div>
						<div class="text-[11.5px] text-[#8A8FA3]">{i.cat}</div>
					</div>
				</div>
				<div class="mb-[2px] flex items-center gap-[8px]">
					<span style={i.statusStyle}>
						{#if i.syncing}
							<span
								class="inline-block h-[9px] w-[9px] animate-[spin_.7s_linear_infinite] rounded-full border-2 border-current border-t-transparent"
							></span>
						{/if}
						{i.status}
					</span>
				</div>
				<div class="mt-[6px] min-h-[16px] text-[12px] text-[#8A8FA3]">
					{i.detail}
				</div>
				{#if i.btnLabel === 'Manage'}
					<DropdownMenu.Root>
						<DropdownMenu.Trigger
							class="transition-opacity outline-none hover:opacity-90"
							style={i.btnStyle}
						>
							<div class="flex items-center justify-center gap-1.5">
								{i.btnLabel}
								<svg
									width="12"
									height="12"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"><path d="M6 9l6 6 6-6" /></svg
								>
							</div>
						</DropdownMenu.Trigger>
						<DropdownMenu.Content
							class="z-50 w-48 rounded-[11px] border border-white/40 bg-white/90 p-1 shadow-lg backdrop-blur-xl"
						>
							<DropdownMenu.Item
								class="cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-medium text-[#3a3f57] transition-colors outline-none data-[highlighted]:bg-black/5"
							>
								Configure
							</DropdownMenu.Item>
							<DropdownMenu.Item
								class="cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-medium text-[#3a3f57] transition-colors outline-none data-[highlighted]:bg-black/5"
							>
								View logs
							</DropdownMenu.Item>
							<DropdownMenu.Separator class="my-1 h-[1px] bg-black/5" />
							<DropdownMenu.Item
								class="cursor-pointer rounded-md px-3 py-1.5 text-[13px] font-medium text-coral transition-colors outline-none data-[highlighted]:bg-coral/10"
							>
								Disconnect
							</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				{:else}
					<button class="transition-opacity hover:opacity-90" style={i.btnStyle}>
						{i.btnLabel}
					</button>
				{/if}
			</div>
		{/each}
	</div>
</div>
