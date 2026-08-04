<script lang="ts">
	import { page } from '$app/stores';
	import { globalState, SESSIONS_DATA, COLORS } from '$lib/data.svelte';

	let sessionId = $derived($page.params.id);

	const sentC = (x: string) =>
		({
			Positive: COLORS.green,
			Neutral: COLORS.faint,
			Negative: COLORS.coral,
			Frustrated: COLORS.coral
		})[x] || COLORS.faint;
	const badge = (c: string) =>
		`display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;line-height:1;color:${c};background:${c}1f;`;

	const fmt = (s: number) => {
		const m = Math.floor(s / 60),
			ss = s % 60;
		return (m < 10 ? '0' : '') + m + ':' + (ss < 10 ? '0' : '') + ss;
	};

	const wf = (color: string, n: number) =>
		Array.from({ length: n }, (_, i) => ({
			style: `width:2.5px;border-radius:2px;background:${color};height:${8 + Math.round(Math.abs(Math.sin(i * 1.7)) * 14)}px;transform-origin:bottom;animation:wave ${(0.7 + ((i * 7) % 9) / 12).toFixed(2)}s ease-in-out ${((i * 13) % 10) / 22}s infinite;`
		}));

	let cur = $derived(SESSIONS_DATA.find((r) => r[0] === sessionId) || SESSIONS_DATA[0]);

	let ws = $derived({
		id: cur[0] as string,
		customer: cur[1] as string,
		persona: cur[3] as string,
		intent: cur[4] as string,
		sentiment: cur[5] as string,
		channel: cur[2] as string,
		crm: cur[8] as string,
		dur: fmt(globalState.dur[cur[0] as string] || 0),
		cost: '$' + globalState.wsCost.toFixed(2),
		confidence: globalState.confidence + '%',
		sentStyle: badge(sentC(cur[5] as string)),
		confColor:
			globalState.confidence < 70
				? COLORS.coral
				: globalState.confidence < 85
					? COLORS.amber
					: COLORS.green,
		confW: globalState.confidence + '%'
	});

	let transcript = $derived(
		globalState.transcript.map((m) => {
			const meAI = m.who === 'ai',
				meAgent = m.who === 'agent';
			return {
				key: m.key,
				name: m.name,
				text: m.text,
				isCustomer: m.who === 'customer',
				rowStyle:
					`display:flex;flex-direction:column;gap:4px;max-width:78%;animation:msgin 0.35s ease;` +
					(m.who === 'customer'
						? 'align-self:flex-start;'
						: 'align-self:flex-end;align-items:flex-end;'),
				bubStyle:
					`padding:10px 13px;border-radius:14px;font-size:13.5px;line-height:1.45;` +
					(m.who === 'customer'
						? 'background:#F1F2F8;color:#1c2036;border-bottom-left-radius:4px;'
						: meAI
							? 'background:#2F63F515;color:#1c2036;border:1px solid #2F63F530;border-bottom-right-radius:4px;'
							: 'background:#D83F9B;color:#white;border-bottom-right-radius:4px;'),
				tagStyle:
					`font-size:11px;font-weight:600;color:` +
					(m.who === 'customer' ? COLORS.faint : meAI ? COLORS.blue : COLORS.pink) +
					';',
				tag: (m.who === 'customer' ? 'Customer · ' : meAI ? 'AI · ' : 'Agent · ') + m.name
			};
		})
	);

	const wsWave = wf(COLORS.violet, 26);
	const custMeta = [
		{ k: 'Account', v: '#AC-88214' },
		{ k: 'Lifetime value', v: '$4,290' },
		{ k: 'Open orders', v: '1 · delayed' },
		{ k: 'Open tickets', v: '2' }
	];
	const timeline = [
		{ text: 'Call connected via Jambonz', time: '09:41:02', color: COLORS.blue },
		{ text: 'Persona Maya greeted customer', time: '09:41:06', color: COLORS.pink },
		{ text: 'Intent detected — refund request', time: '09:41:21', color: COLORS.violet },
		{ text: 'Knowledge article retrieved', time: '09:41:58', color: COLORS.green },
		{ text: 'Negative sentiment detected', time: '09:42:24', color: COLORS.coral },
		{ text: 'Human agent Sarah joined', time: '09:43:11', color: COLORS.amber }
	];

	const actC = (c: string, label: string) => ({
		label,
		style: `display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:9px;font-size:12.5px;font-weight:600;cursor:pointer;border:1px solid ${c}33;background:${c === '#5A5F72' ? '#fff' : c + '12'};color:${c === '#5A5F72' ? '#5A5F72' : c};`
	});

	const supActions = [
		actC('#2F63F5', 'Listen'),
		actC('#7552ED', 'Whisper'),
		actC('#D83F9B', 'Take over'),
		actC('#F5A524', 'Pause AI'),
		actC('#5A5F72', 'Transfer'),
		actC('#E5484D', 'End session')
	];

	const knowSources = [
		{ name: 'Refund Policy · §4.2', score: '94%' },
		{ name: 'Delayed Shipment SOP', score: '88%' },
		{ name: 'Customer Compensation Guidelines', score: '81%' }
	];
</script>

<div class="flex h-full flex-col">
	<div class="flex flex-wrap items-center gap-4 border-b border-[#EAEBF3] bg-white px-[26px] py-4">
		<a
			href="/live"
			class="flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#5A5F72] no-underline hover:text-ink"
		>
			<svg
				width="17"
				height="17"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"><path d="M15 18l-6-6 6-6" /></svg
			>
			Live Operations
		</a>
		<div class="h-5 w-px bg-[#E7E8F1]"></div>
		<div class="flex items-center gap-[10px]">
			<span
				class="flex items-center gap-1.5 rounded-lg bg-[#FF6E7316] px-2.5 py-1 font-mono text-[13px] font-semibold text-[#e5484d]"
			>
				<span class="h-[7px] w-[7px] animate-[livepulse_1.6s_infinite] rounded-full bg-coral"
				></span>{ws.id} · LIVE
			</span>
			<span style={ws.sentStyle}>{ws.sentiment} sentiment</span>
		</div>
		<div class="ml-auto flex items-center gap-[18px] text-xs text-[#8A8FA3]">
			<div>Duration <span class="font-mono font-semibold text-ink">{ws.dur}</span></div>
			<div>Session cost <span class="font-mono font-semibold text-ink">{ws.cost}</span></div>
			<div>CRM <span class="font-semibold text-ink">{ws.crm}</span></div>
		</div>
	</div>

	<div class="grid min-h-0 flex-1 grid-cols-[290px_1fr_330px] gap-0">
		<div class="overflow-y-auto border-r border-[#EAEBF3] bg-white p-5">
			<div class="mb-[14px] text-[11px] font-bold tracking-[0.6px] text-[#8A8FA3] uppercase">
				Customer context
			</div>
			<div class="mb-[18px] flex items-center gap-3">
				<div
					class="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-violet to-blue text-lg font-bold text-white"
				>
					MR
				</div>
				<div>
					<div class="text-base font-semibold">{ws.customer}</div>
					<div class="text-[12.5px] text-[#8A8FA3]">Premier · Customer since 2021</div>
				</div>
			</div>
			<div class="mb-[18px] flex flex-col gap-px rounded-xl bg-[#F4F5FA] p-1">
				{#each custMeta as m}
					<div class="flex justify-between px-[11px] py-2 text-[12.5px]">
						<span class="text-[#8A8FA3]">{m.k}</span><span class="font-semibold">{m.v}</span>
					</div>
				{/each}
			</div>
			<div class="mb-3 text-[11px] font-bold tracking-[0.6px] text-[#8A8FA3] uppercase">
				CRM timeline
			</div>
			<div class="flex flex-col gap-0">
				{#each timeline as t}
					<div class="flex gap-[11px]">
						<div class="flex flex-col items-center">
							<div
								class="mt-1 h-[9px] w-[9px] shrink-0 rounded-full"
								style="background:{t.color};"
							></div>
							<div class="w-[2px] flex-1 bg-[#EDEEF5]"></div>
						</div>
						<div class="pb-[14px]">
							<div class="text-[12.5px] leading-snug font-medium text-[#2a2e44]">{t.text}</div>
							<div class="mt-0.5 font-mono text-[11px] text-[#a1a5b8]">{t.time}</div>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="flex min-h-0 flex-col bg-[#F8F9FC]">
			<div
				class="flex items-center justify-between border-b border-[#EAEBF3] bg-white px-[22px] py-[13px]"
			>
				<div class="flex items-center gap-2.5">
					<div class="flex h-5 items-end gap-[2px]">
						{#each wsWave as w}
							<div style={w.style}></div>
						{/each}
					</div>
					<span class="text-[13px] font-semibold text-ink">Live transcript</span>
					<span class="text-xs text-[#8A8FA3]">· Persona {ws.persona} · Agent Sarah listening</span>
				</div>
				<span class="rounded-md bg-[#7552ED14] px-2.5 py-1 text-[11.5px] font-semibold text-violet"
					>Intent: {ws.intent}</span
				>
			</div>
			<div class="flex flex-1 flex-col gap-[14px] overflow-y-auto p-[22px]">
				{#each transcript as m (m.key)}
					<div style={m.rowStyle}>
						<div style={m.tagStyle}>{m.tag}</div>
						<div style={m.bubStyle} class="text-white">{m.text}</div>
					</div>
				{/each}
				<div
					class="flex items-center gap-1.5 self-start rounded-xl rounded-bl-[4px] bg-[#F1F2F8] px-[14px] py-[9px]"
				>
					<span class="h-1.5 w-1.5 animate-[livepulse_1.2s_infinite] rounded-full bg-[#b0b4c6]"
					></span>
					<span class="h-1.5 w-1.5 animate-[livepulse_1.2s_0.2s_infinite] rounded-full bg-[#b0b4c6]"
					></span>
					<span class="h-1.5 w-1.5 animate-[livepulse_1.2s_0.4s_infinite] rounded-full bg-[#b0b4c6]"
					></span>
				</div>
			</div>
			<div
				class="flex flex-wrap items-center gap-2 border-t border-[#EAEBF3] bg-white px-[22px] py-[14px]"
			>
				{#each supActions as a}
					<button style={a.style} class="hover:brightness-95">{a.label}</button>
				{/each}
			</div>
		</div>

		<div class="overflow-y-auto border-l border-[#EAEBF3] bg-white p-5">
			<div class="mb-4 flex items-center gap-2">
				<svg
					width="17"
					height="17"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#7552ED"
					stroke-width="1.7"
					stroke-linecap="round"
					stroke-linejoin="round"
					><path d="M12 3l1.7 4.6L18.5 9l-4.8 1.4L12 15l-1.7-4.6L5.5 9l4.8-1.4z" /></svg
				>
				<span class="text-[13px] font-bold text-ink">AI Intelligence</span>
			</div>
			<div class="mb-[14px] rounded-[13px] border border-[#EDEEF5] p-[15px]">
				<div class="mb-1.5 flex items-baseline justify-between">
					<span class="text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase"
						>Suggested action</span
					>
					<span class="text-xs font-bold" style="color:{ws.confColor}">{ws.confidence}</span>
				</div>
				<div class="mb-[5px] text-[14.5px] font-semibold">
					Offer expedited replacement or refund
				</div>
				<div class="mb-2.5 text-[12.5px] leading-relaxed text-[#5A5F72]">
					Order delayed >7 days · customer eligible under Compensation Policy §2.1.
				</div>
				<div class="mb-3 h-1.5 overflow-hidden rounded-full bg-[#F0F1F7]">
					<div
						class="h-full rounded-full transition-all duration-500 ease-out"
						style="background:{ws.confColor}; width:{ws.confW};"
					></div>
				</div>
				<div class="flex gap-2">
					<button
						class="flex-1 cursor-pointer rounded-[9px] border-none bg-pink py-[9px] text-[12.5px] font-semibold text-white"
						>Apply</button
					>
					<button
						class="flex-1 cursor-pointer rounded-[9px] border border-[#E7E8F1] bg-white py-[9px] text-[12.5px] font-semibold text-[#5A5F72]"
						>Dismiss</button
					>
				</div>
			</div>
			<div
				class="mb-4 flex items-start gap-2.5 rounded-xl border border-[#FF6E7333] bg-[#FF6E7312] px-3.5 py-3"
			>
				<svg
					width="17"
					height="17"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#e5484d"
					stroke-width="1.9"
					stroke-linecap="round"
					class="mt-[1px] shrink-0"
					><path d="M12 8v5" /><path d="M12 16.5v.5" /><path
						d="M10.3 3.9 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"
					/></svg
				>
				<div>
					<div class="text-[12.5px] font-bold text-[#c0333b]">Compliance guardrail</div>
					<div class="mt-0.5 text-xs leading-snug text-[#8a4a4d]">
						Do not promise a refund before verifying payment status.
					</div>
				</div>
			</div>
			<div class="mb-4 grid grid-cols-2 gap-2.5">
				<div class="rounded-[11px] border border-[#EDEEF5] p-3">
					<div class="mb-1 text-[11px] text-[#8A8FA3]">Detected intent</div>
					<div class="text-[13.5px] font-semibold">Refund request</div>
				</div>
				<div class="rounded-[11px] border border-[#EDEEF5] p-3">
					<div class="mb-1 text-[11px] text-[#8A8FA3]">Risk level</div>
					<div class="text-[13.5px] font-semibold text-coral">High</div>
				</div>
			</div>
			<div class="mb-2.5 text-[11px] font-bold tracking-[0.5px] text-[#8A8FA3] uppercase">
				Knowledge sources
			</div>
			<div class="flex flex-col gap-2">
				{#each knowSources as k}
					<div
						class="flex cursor-pointer items-center gap-2.5 rounded-[11px] border border-[#EDEEF5] px-3 py-2.5 hover:border-[#c9ccdd]"
					>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#17B26A"
							stroke-width="1.7"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="shrink-0"
							><path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z" /><path
								d="M4 18a2 2 0 0 0 2 2h13"
							/></svg
						>
						<span class="flex-1 text-[12.5px] font-medium">{k.name}</span>
						<span class="text-[11.5px] font-bold text-[#0f8a51]">{k.score}</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
