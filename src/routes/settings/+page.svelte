<script lang="ts">
	import { TEAM, SETTINGS_GROUPS, COLORS } from '$lib/data.svelte';
	import { staggerEntrance } from '$lib/animations';
	import { Dialog } from 'bits-ui';

	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	let team = $derived(
		TEAM.map((t) => ({
			name: t[0] as string,
			email: t[1] as string,
			role: t[2] as string,
			status: t[3] as string,
			initial: (t[0] as string)
				.split(' ')
				.map((x) => x[0])
				.join(''),
			accent: t[4] as string,
			statusStyle: badge(t[3] === 'Active' ? COLORS.green : COLORS.amber),
			avatarStyle: `width:36px;height:36px;border-radius:10px;background:linear-gradient(140deg,${t[4]},${t[4]}bb);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;flex:0 0 36px;`
		}))
	);

	let settingsGroups = $derived(
		SETTINGS_GROUPS.map((s) => ({
			label: s[0] as string,
			value: s[1] as string
		}))
	);
</script>

<div class="max-w-[1360px] px-[30px] pt-[26px] pb-[40px]">
	<div class="mb-[20px]">
		<h1 class="m-0 mb-1.5 text-[24px] font-bold tracking-[-0.3px]">Settings</h1>
		<p class="m-0 text-[14px] text-[#5A5F72]">Organization configuration and team access</p>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] items-start gap-[16px]">
		<div
			use:staggerEntrance={{ delay: 0.1, y: 30 }}
			class="rounded-[16px] border border-white/40 bg-white/50 px-[20px] py-[8px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
		>
			{#each settingsGroups as s}
				<div class="flex items-center justify-between border-b border-black/5 py-[15px]">
					<div>
						<div class="text-[13.5px] font-semibold">{s.label}</div>
						<div class="mt-[2px] text-[12.5px] text-[#8A8FA3]">{s.value}</div>
					</div>
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="#c9ccdd"
						stroke-width="2.2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M9 6l6 6-6 6" />
					</svg>
				</div>
			{/each}
		</div>

		<div
			use:staggerEntrance={{ delay: 0.2, y: 30 }}
			class="overflow-hidden rounded-[16px] border border-white/40 bg-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-2xl overflow-x-auto"
		>
			<div
				class="flex items-center justify-between border-b border-white/20 bg-white/30 px-[20px] py-[16px]"
			>
				<span class="text-[15px] font-semibold">Team members</span>
				<Dialog.Root>
					<Dialog.Trigger
						class="cursor-pointer rounded-[8px] border-none bg-pink px-[13px] py-[7px] text-[12.5px] font-semibold text-white transition-transform hover:scale-105"
					>
						Invite
					</Dialog.Trigger>
					<Dialog.Portal>
						<Dialog.Overlay class="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-all" />
						<Dialog.Content
							class="fixed top-1/2 left-1/2 z-50 w-full max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] border border-white/40 bg-white/80 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
						>
							<Dialog.Title class="mb-1 text-[18px] font-bold tracking-[-0.3px]"
								>Invite Team Member</Dialog.Title
							>
							<Dialog.Description class="mb-5 text-[13px] text-[#5A5F72]">
								Send an email invitation to join Acme Support.
							</Dialog.Description>

							<div class="mb-4">
								<label class="mb-1.5 block text-[12.5px] font-semibold text-[#3a3f57]">Email address</label>
								<input
									type="email"
									placeholder="colleague@acme.com"
									class="w-full rounded-[9px] border border-black/10 bg-white/60 px-3 py-2 text-[13.5px] text-ink shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] outline-none placeholder:text-[#9296AB] focus:border-pink/50"
								/>
							</div>

							<div class="mb-6">
								<label class="mb-1.5 block text-[12.5px] font-semibold text-[#3a3f57]">Role</label>
								<select
									class="w-full rounded-[9px] border border-black/10 bg-white/60 px-3 py-2 text-[13.5px] text-ink shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] outline-none focus:border-pink/50"
								>
									<option value="agent">Agent (Resolve tickets, take calls)</option>
									<option value="supervisor">Supervisor (Monitor, barge, reports)</option>
									<option value="admin">Admin (Billing, full access)</option>
									<option value="viewer">Viewer (Read-only)</option>
								</select>
							</div>

							<div class="flex justify-end gap-2">
								<Dialog.Close
									class="cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white px-4 py-2 text-[13px] font-semibold text-[#5A5F72] transition-colors hover:bg-gray-50"
								>
									Cancel
								</Dialog.Close>
								<Dialog.Close
									class="cursor-pointer rounded-[9px] border-none bg-pink px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-105"
								>
									Send invite
								</Dialog.Close>
							</div>
						</Dialog.Content>
					</Dialog.Portal>
				</Dialog.Root>
			</div>
			{#each team as t}
				<div
					class="grid grid-cols-[1.6fr_100px_90px] items-center gap-[12px] border-b border-black/5 px-[20px] py-[13px]"
				>
					<div class="flex min-w-0 items-center gap-[12px]">
						<div style={t.avatarStyle}>{t.initial}</div>
						<div class="min-w-0">
							<div class="text-[13.5px] font-semibold">{t.name}</div>
							<div class="text-[12px] text-[#8A8FA3]">{t.email}</div>
						</div>
					</div>
					<div class="text-[13px] font-medium text-[#3a3f57]">{t.role}</div>
					<div><span style={t.statusStyle}>{t.status}</span></div>
				</div>
			{/each}
		</div>
	</div>
</div>
