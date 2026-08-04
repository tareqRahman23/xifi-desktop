export const COLORS = {
	ink: '#101239',
	pink: '#D83F9B',
	blue: '#2F63F5',
	violet: '#7552ED',
	coral: '#FF6E73',
	green: '#17B26A',
	amber: '#F5A524',
	red: '#E5484D',
	mut: '#5A5F72',
	faint: '#9296AB',
	bord: '#EAEBF3'
};

const FEED_POOL = [
	['AI persona “Maya” answered an inbound call', 'ai'],
	['Session escalated to human agent — Billing dispute', 'escalate'],
	['Zendesk ticket #48291 updated', 'crm'],
	['Customer sentiment changed: Neutral → Frustrated', 'sentiment'],
	['Knowledge article used: Refund Policy', 'knowledge'],
	['Automation ran: Create ticket on negative sentiment', 'auto'],
	['AI persona “Alex” resolved an order-status chat', 'ai'],
	['Call campaign “Delivery follow-up” dialed 40 numbers', 'call'],
	['Knowledge sync completed: Notion — Ops SOPs', 'knowledge'],
	['Sofia handed off to human agent — identity check', 'escalate'],
	['Whisper guidance sent to agent on C-28488', 'ai'],
	['CRM record synced to Salesforce for Acme Ltd', 'crm']
];

const FEED_COLOR: Record<string, string> = {
	ai: COLORS.blue,
	escalate: COLORS.coral,
	crm: COLORS.violet,
	sentiment: COLORS.amber,
	knowledge: COLORS.green,
	auto: COLORS.green,
	call: COLORS.violet
};

const TX_SEED = [
	[
		'ai',
		'Maya',
		'Thanks for calling XIFI support, this is Maya. I can see your order #A-4471 — how can I help today?'
	],
	[
		'customer',
		'Marcus',
		'I ordered a replacement part twelve days ago and it still hasn’t shipped. I want a refund.'
	],
	[
		'ai',
		'Maya',
		'I’m sorry about the delay on #A-4471. Let me pull up the live shipment status for you right now.'
	],
	[
		'customer',
		'Marcus',
		'This is the second time this has happened. It’s honestly really frustrating.'
	],
	[
		'ai',
		'Maya',
		'I completely understand, and I’m sorry. Your parcel is held at the carrier hub. I can send a replacement today or start a refund — which would you prefer?'
	],
	['customer', 'Marcus', 'At this point I just want my money back.'],
	[
		'agent',
		'Sarah',
		'Hi Marcus, this is Sarah — I’m joining to get this resolved for you right away.'
	]
];

const TX_POOL = [
	['customer', 'Marcus', 'Okay, thank you. How long will the refund take?'],
	[
		'agent',
		'Sarah',
		'I’ve approved the full refund — it’ll be back on your card in 3–5 business days.'
	],
	['customer', 'Marcus', 'That works for me. I appreciate you sorting it out.'],
	['ai', 'Maya', 'Refund logged and ticket #48291 updated in Zendesk.'],
	['agent', 'Sarah', 'You’ll get a confirmation email within a few minutes as well.'],
	['customer', 'Marcus', 'Perfect, got it. Thanks again for the help.']
];

function clock() {
	return new Date().toLocaleTimeString('en-GB', { hour12: false });
}

export const SESSIONS_DATA = [
	['C-28491', 'Marcus Reyes', 'Voice', 'Maya', 'Refund', 'Negative', 71, 'High', 'Zendesk'],
	[
		'C-28490',
		'Acme Ltd · D. Cho',
		'Chat',
		'Alex',
		'Order status',
		'Neutral',
		88,
		'Low',
		'Salesforce'
	],
	['C-28489', 'Priya Nair', 'Voice', 'Maya', 'Sales', 'Positive', 94, 'Low', 'Zendesk'],
	['C-28488', 'Tomás Herrera', 'Chat', 'Sofia', 'Billing', 'Frustrated', 63, 'High', 'Freshdesk'],
	['C-28487', 'Lena Wörnhard', 'Voice', 'Alex', 'Warranty', 'Neutral', 82, 'Med', 'Zendesk'],
	['C-28486', 'Grace Okafor', 'Chat', 'Maya', 'Cancellation', 'Negative', 69, 'Med', 'Salesforce'],
	['C-28485', 'Yuki Tanaka', 'Voice', 'Sofia', 'Onboarding', 'Positive', 91, 'Low', 'Zendesk'],
	['C-28484', 'Robert Feld', 'Chat', 'Alex', 'Upgrade', 'Neutral', 85, 'Low', 'Freshdesk']
];

export const TICKETS_DATA = [
	[
		'48291',
		'Marcus Reyes',
		'Zendesk',
		'High',
		'Maya → Sarah',
		'Escalated',
		'23 min',
		'Refund not received after 12 days'
	],
	[
		'48290',
		'Acme Ltd',
		'Salesforce',
		'Medium',
		'Alex',
		'AI Resolved',
		'—',
		'Duplicate invoice on renewal'
	],
	['48289', 'Priya Nair', 'Zendesk', 'Low', 'Maya', 'Open', '1h 40m', 'How to add a second seat'],
	[
		'48288',
		'Tomás Herrera',
		'Freshdesk',
		'High',
		'Sofia → Sarah',
		'Escalated',
		'8 min',
		'Charged twice for one order'
	],
	[
		'48287',
		'Grace Okafor',
		'Salesforce',
		'Medium',
		'Maya',
		'Awaiting Customer',
		'—',
		'Requesting cancellation confirmation'
	],
	['48286', 'Yuki Tanaka', 'Zendesk', 'Low', 'Sofia', 'Resolved', '—', 'Password reset loop'],
	[
		'48285',
		'Robert Feld',
		'Freshdesk',
		'Medium',
		'Alex',
		'Open',
		'3h 12m',
		'Upgrade to annual plan pricing'
	]
];

export const PERSONAS_DATA = [
	[
		'Maya',
		'Customer Support',
		'Support',
		'Voice + Avatar',
		'EN · ES',
		'GPT-4o',
		'Ava',
		23,
		78,
		'Active',
		COLORS.pink
	],
	[
		'Alex',
		'Sales Assistant',
		'Revenue',
		'Voice',
		'EN',
		'Llama-3.1-70B',
		'Noah',
		11,
		71,
		'Active',
		COLORS.blue
	],
	[
		'Sofia',
		'Healthcare Guide',
		'Clinical',
		'Chat + Avatar',
		'EN · DE',
		'GPT-4o',
		'Mia',
		8,
		83,
		'Active',
		COLORS.violet
	],
	[
		'Rex',
		'Technical Triage',
		'Support',
		'Chat',
		'EN',
		'Llama-3.1-70B',
		'—',
		0,
		0,
		'Draft',
		COLORS.coral
	],
	[
		'Nova',
		'Billing Specialist',
		'Finance',
		'Voice',
		'EN · FR',
		'GPT-4o-mini',
		'Eli',
		5,
		74,
		'Active',
		COLORS.green
	],
	[
		'Iris',
		'Onboarding Coach',
		'Success',
		'Chat + Avatar',
		'EN',
		'GPT-4o',
		'Lea',
		3,
		69,
		'Draft',
		COLORS.amber
	]
];

export const SOURCES_DATA = [
	['Google Drive', 'Connected', '8 min ago', '6,204', 'Indexed', 'Maya, Alex', COLORS.green],
	['Company Website', 'Connected', '2 h ago', '1,932', 'Indexed', 'All', COLORS.green],
	['Zendesk Help Center', 'Connected', '14 min ago', '3,410', 'Indexed', 'Maya', COLORS.green],
	['Notion · Ops SOPs', 'Syncing', 'now', '842', 'Syncing', 'Sofia', COLORS.blue],
	['SharePoint · Legal', 'Error', '2 days ago', '318', 'Failed', 'All', COLORS.red],
	['File uploads', 'Connected', '1 h ago', '136', 'Indexed', 'Rex', COLORS.green]
];

export const DOCS_DATA = [
	['Refund Policy', 'Drive', 'Indexed', 'Today', 'Maya'],
	['Delayed Shipment SOP', 'Notion', 'Indexed', 'Today', 'Maya, Sofia'],
	['Product Compatibility Guide', 'Website', 'Indexed', 'Yesterday', 'Alex'],
	['Customer Compensation Guidelines', 'Drive', 'Indexed', '2 days ago', 'All'],
	['Compliance SOP v4', 'SharePoint', 'Error', '2 days ago', 'All'],
	['Warranty Terms 2026', 'Upload', 'Indexed', '3 days ago', 'Alex, Rex'],
	['Onboarding Playbook', 'Notion', 'Syncing', 'now', 'Iris']
];

class AppState {
	// Use Svelte 5 runes
	mobileSidebarOpen = $state(false);
	activeSessions = $state(87);
	conversationsToday = $state(1284);
	cost = $state(184.2);
	confidence = $state(92);
	wsCost = $state(3.18);

	dur = $state<Record<string, number>>({
		'C-28491': 258,
		'C-28490': 124,
		'C-28489': 451,
		'C-28488': 92,
		'C-28487': 316,
		'C-28486': 205,
		'C-28485': 38,
		'C-28484': 147
	});

	feed = $state(
		[
			[0, 'AI persona “Maya” answered an inbound call', 'ai'],
			[1, 'Session escalated to human agent — Billing dispute', 'escalate'],
			[2, 'Zendesk ticket #48291 updated', 'crm'],
			[3, 'Customer sentiment changed: Neutral → Frustrated', 'sentiment'],
			[4, 'Knowledge article used: Refund Policy', 'knowledge'],
			[5, 'Automation ran: Create ticket on negative sentiment', 'auto']
		].map(([i, t, k], n) => ({
			key: i as number,
			text: t as string,
			kind: k as string,
			color: FEED_COLOR[k as string],
			time: new Date(Date.now() - n * 13000).toLocaleTimeString('en-GB', { hour12: false })
		}))
	);

	transcript = $state(
		TX_SEED.map((x, i) => ({
			key: i,
			who: x[0],
			name: x[1],
			text: x[2]
		}))
	);

	private _fk = 6;
	private _tk = TX_SEED.length;
	private _tp = 0;
	private intervalIds: number[] = [];

	constructor() {
		this.startSimulation();
	}

	startSimulation() {
		if (typeof window !== 'undefined') {
			this.intervalIds.push(
				window.setInterval(() => {
					for (const k in this.dur) this.dur[k]++;
					this.wsCost = +(this.wsCost + 0.004).toFixed(3);
					this.cost = +(this.cost + 0.03).toFixed(2);
				}, 1000)
			);

			this.intervalIds.push(
				window.setInterval(() => {
					const p = FEED_POOL[Math.floor(Math.random() * FEED_POOL.length)];
					this.feed = [
						{ key: this._fk++, text: p[0], kind: p[1], color: FEED_COLOR[p[1]], time: clock() },
						...this.feed
					].slice(0, 7);
				}, 4200)
			);

			this.intervalIds.push(
				window.setInterval(() => {
					const p = TX_POOL[this._tp % TX_POOL.length];
					this._tp++;
					this.transcript = [
						...this.transcript,
						{ key: this._tk++, who: p[0], name: p[1], text: p[2] }
					].slice(-9);
				}, 3800)
			);

			this.intervalIds.push(
				window.setInterval(() => {
					this.activeSessions = Math.max(
						70,
						this.activeSessions + Math.round((Math.random() - 0.45) * 4)
					);
					this.conversationsToday += Math.floor(Math.random() * 4);
				}, 5000)
			);

			this.intervalIds.push(
				window.setInterval(() => {
					this.confidence = 85 + Math.floor(Math.random() * 11);
				}, 2400)
			);
		}
	}

	stopSimulation() {
		this.intervalIds.forEach((id) => window.clearInterval(id));
	}
}

export const globalState = new AppState();

// ---- Conversations ----
export const CONV = [
	[
		'#CV-9921',
		'Marcus Reyes',
		'Voice',
		'Maya',
		'Refund',
		14,
		'Negative',
		'Escalated',
		'2m ago',
		'I ordered a replacement part twelve days ago…'
	],
	[
		'#CV-9920',
		'Danielle Cho · Acme',
		'Chat',
		'Alex',
		'Order status',
		6,
		'Neutral',
		'AI Active',
		'just now',
		'Can you tell me where my shipment is?'
	],
	[
		'#CV-9919',
		'Priya Nair',
		'Voice',
		'Maya',
		'Sales',
		9,
		'Positive',
		'AI Resolved',
		'5m ago',
		'I want to add a second seat to my plan.'
	],
	[
		'#CV-9918',
		'Tomás Herrera',
		'Chat',
		'Sofia',
		'Billing',
		21,
		'Frustrated',
		'Escalated',
		'8m ago',
		'I was charged twice for the same order!'
	],
	[
		'#CV-9917',
		'Lena Wörnhard',
		'Voice',
		'Alex',
		'Warranty',
		7,
		'Neutral',
		'AI Active',
		'11m ago',
		'Is my device still under warranty?'
	],
	[
		'#CV-9916',
		'Grace Okafor',
		'Chat',
		'Maya',
		'Cancellation',
		12,
		'Negative',
		'Awaiting',
		'14m ago',
		'I would like to cancel my subscription.'
	],
	[
		'#CV-9915',
		'Yuki Tanaka',
		'Voice',
		'Sofia',
		'Onboarding',
		5,
		'Positive',
		'AI Resolved',
		'19m ago',
		'How do I set up my first workspace?'
	],
	[
		'#CV-9914',
		'Robert Feld',
		'Chat',
		'Alex',
		'Upgrade',
		8,
		'Neutral',
		'AI Active',
		'22m ago',
		'What does the annual plan cost?'
	]
];

// ---- Calls ----
export const CAMP = [
	['Delivery follow-up', 'Alex', 'Active', 412, 318, '77%', COLORS.blue],
	['Renewal reminders', 'Nova', 'Active', 280, 201, '72%', COLORS.green],
	['Win-back Q3', 'Alex', 'Paused', 150, 64, '43%', COLORS.amber],
	['NPS check-in', 'Maya', 'Scheduled', 0, 0, '—', COLORS.faint]
];

export const CALLS = [
	['+1 555 284 0192', 'Marcus Reyes', 'Maya', 'Inbound', '04:18', 'Escalated', 'Negative'],
	['+1 555 662 7741', 'Priya Nair', 'Maya', 'Inbound', '07:31', 'Resolved', 'Positive'],
	['+1 555 903 1120', 'Outbound · Renewal', 'Nova', 'Outbound', '02:44', 'Voicemail', '—'],
	['+1 555 118 4457', 'Lena Wörnhard', 'Alex', 'Inbound', '05:16', 'Resolved', 'Neutral'],
	['+1 555 776 2093', 'Outbound · Follow-up', 'Alex', 'Outbound', '03:52', 'Connected', 'Positive'],
	['+1 555 340 8890', 'Yuki Tanaka', 'Sofia', 'Inbound', '01:38', 'Resolved', 'Positive']
];

// ---- Automations ----
export const AUTO = [
	[
		'r1',
		'Create ticket on negative sentiment',
		'Sentiment < −0.4 for 2 turns',
		'Create Zendesk ticket + tag urgent',
		1284,
		COLORS.coral
	],
	[
		'r2',
		'Escalate refund requests over $500',
		'Intent = refund AND amount > $500',
		'Route to human agent',
		96,
		COLORS.pink
	],
	[
		'r3',
		'Auto-send tracking link',
		'Intent = order status',
		'Reply with live tracking URL',
		540,
		COLORS.blue
	],
	[
		'r4',
		'Sync resolved chats to CRM',
		'Conversation status = resolved',
		'Push transcript + summary to CRM',
		3120,
		COLORS.violet
	],
	[
		'r5',
		'Trigger CSAT survey',
		'Conversation closed',
		'Send CSAT survey after 5 min',
		2044,
		COLORS.green
	],
	[
		'r6',
		'Flag compliance keywords',
		'Message contains legal/medical terms',
		'Notify supervisor + pause AI',
		38,
		COLORS.amber
	]
];

// ---- Insights ----
export const INS = [
	[
		'trend',
		'Refund requests up 34% this week',
		'Driven by shipment delays from the West-coast hub. 62% mention “delayed” or “late”.',
		'View conversations',
		COLORS.coral
	],
	[
		'win',
		'AI resolution rate hit 78%',
		'+3.1 pts vs last week — Maya and Sofia are handling most order-status intents autonomously.',
		'See breakdown',
		COLORS.green
	],
	[
		'anomaly',
		'Spike in Spanish-language chats',
		'ES volume +180% since Tuesday. Consider adding a dedicated ES persona.',
		'Create persona',
		COLORS.violet
	],
	[
		'cost',
		'GPT-4o is 62% of model spend',
		'Routing order-status intents to a local model could save ~$41/day at current volume.',
		'Optimize routing',
		COLORS.blue
	],
	[
		'csat',
		'CSAT dipped on billing intents',
		'Billing conversations score 3.9/5 vs 4.6 overall — mostly double-charge disputes.',
		'Review quality',
		COLORS.amber
	],
	[
		'knowledge',
		'2 knowledge sources are stale',
		'SharePoint · Legal failed to sync 2 days ago. 318 documents may be outdated.',
		'Fix sources',
		COLORS.pink
	]
];

// ---- Analytics ----
export const AN_KPIS = [
	['Total conversations', '18,204', '+12.4%', COLORS.green],
	['Avg handle time', '3m 42s', '−18s', COLORS.green],
	['CSAT', '4.6 / 5', '+0.2', COLORS.green],
	['Deflection rate', '78%', '+3.1 pts', COLORS.green],
	['Cost per conv.', '$0.31', '−$0.04', COLORS.green],
	['Escalation rate', '12%', '−1.4 pts', COLORS.green]
];

export const AN_CHANNELS = [
	['Voice', '44%', COLORS.violet],
	['Web chat', '31%', COLORS.blue],
	['WhatsApp', '14%', COLORS.green],
	['Email', '8%', COLORS.amber],
	['SMS', '3%', COLORS.pink]
];

export const AN_TOP_INTENTS = [
	['Order status', 4210, '23%'],
	['Refund / return', 3180, '17%'],
	['Billing dispute', 2340, '13%'],
	['Sales inquiry', 1980, '11%'],
	['Warranty', 1520, '8%'],
	['Cancellation', 1210, '7%']
];

// ---- Quality ----
export const Q_SCORE = [
	['Overall QA score', '92%', COLORS.green],
	['Conversations reviewed', '1,240', COLORS.ink],
	['Auto-flagged', '38', COLORS.coral],
	['Policy adherence', '98%', COLORS.green]
];

export const Q_CATS = [
	['Empathy & tone', 94],
	['Policy adherence', 98],
	['Resolution accuracy', 89],
	['Knowledge grounding', 91],
	['Escalation timing', 86]
];

export const Q_REV = [
	['#CV-9921', 'Maya', 'Refund', 72, 'Flagged', 'Promised refund before payment check'],
	['#CV-9919', 'Maya', 'Sales', 96, 'Passed', '—'],
	['#CV-9918', 'Sofia', 'Billing', 68, 'Flagged', 'Missed identity verification step'],
	['#CV-9915', 'Sofia', 'Onboarding', 98, 'Passed', '—'],
	['#CV-9914', 'Alex', 'Upgrade', 91, 'Passed', '—'],
	['#CV-9910', 'Nova', 'Billing', 84, 'Review', 'Verbose — exceeded target handle time']
];

// ---- Integrations ----
export const INTG = [
	['Zendesk', 'CRM · Ticketing', 'Connected', 'Syncing 3.4k tickets', COLORS.green],
	['Salesforce', 'CRM', 'Connected', '2-way contact sync', COLORS.green],
	['Freshdesk', 'Ticketing', 'Connected', 'Inbound only', COLORS.green],
	['Slack', 'Notifications', 'Connected', '#support-escalations', COLORS.green],
	['Twilio', 'Voice · SMS', 'Connected', '4 numbers active', COLORS.green],
	['WhatsApp Business', 'Messaging', 'Connected', 'Verified sender', COLORS.green],
	['ElevenLabs', 'Voice synthesis', 'Connected', '12 voices', COLORS.green],
	['Notion', 'Knowledge', 'Syncing', 'Ops SOPs', COLORS.blue],
	['SharePoint', 'Knowledge', 'Error', 'Auth expired', COLORS.red],
	['Stripe', 'Billing', 'Not connected', 'Enable refunds', COLORS.faint],
	['HubSpot', 'CRM', 'Not connected', '', COLORS.faint],
	['Jira', 'Issue tracking', 'Not connected', '', COLORS.faint]
];

// ---- Billing ----
export const BILL_METERS = [
	['Conversations', '18,204', '25,000', 73, COLORS.blue],
	['Voice minutes', '9,120', '12,000', 76, COLORS.violet],
	['AI persona seats', '6', '10', 60, COLORS.pink],
	['Knowledge storage', '12.8 GB', '50 GB', 26, COLORS.green]
];

export const BILL_COST = [
	['LLM inference (GPT-4o)', '$1,842', COLORS.blue],
	['Voice synthesis', '$864', COLORS.violet],
	['Speech-to-text', '$1,038', COLORS.green],
	['Avatar rendering', '$636', COLORS.pink],
	['Telephony', '$412', COLORS.amber]
];

export const INV = [
	['INV-2026-07', 'Jul 2026', '$4,792.00', 'Paid'],
	['INV-2026-06', 'Jun 2026', '$4,410.00', 'Paid'],
	['INV-2026-05', 'May 2026', '$3,988.00', 'Paid'],
	['INV-2026-04', 'Apr 2026', '$3,650.00', 'Paid']
];

// ---- Health ----
export const SVC = [
	['Conversation Engine', 'Operational', 99.99, '142ms', COLORS.green],
	['Voice Gateway (Jambonz)', 'Operational', 99.97, '88ms', COLORS.green],
	['LLM Router', 'Operational', 99.95, '410ms', COLORS.green],
	['Speech-to-Text', 'Degraded', 99.4, '620ms', COLORS.amber],
	['Knowledge Retrieval', 'Operational', 99.98, '96ms', COLORS.green],
	['CRM Sync', 'Operational', 99.92, '220ms', COLORS.green],
	['Avatar Renderer', 'Operational', 99.9, '180ms', COLORS.green]
];

export const INCIDENTS = [
	['Resolved', 'STT latency elevated in EU-West', '2h 14m', 'Aug 2, 2026', COLORS.green],
	['Resolved', 'SharePoint sync auth failure', 'ongoing', 'Aug 1, 2026', COLORS.amber],
	['Resolved', 'Brief LLM router 503s', '22m', 'Jul 28, 2026', COLORS.green]
];

// ---- Developers ----
export const API_KEYS = [
	['Production', 'pk_live_••••••••4a91', 'Aug 1, 2026', 'Sarah W.'],
	['Staging', 'pk_test_••••••••7c02', 'Jul 12, 2026', 'Dev Team'],
	['Analytics read-only', 'pk_ro_••••••••11d8', 'Jun 3, 2026', 'Data Team']
];

export const WEBHOOKS = [
	['conversation.escalated', 'https://api.acme.com/hooks/escalate', 'Active', COLORS.green],
	['ticket.created', 'https://api.acme.com/hooks/ticket', 'Active', COLORS.green],
	['sentiment.negative', 'https://api.acme.com/hooks/alert', 'Active', COLORS.green],
	['persona.deployed', 'https://hooks.slack.com/…', 'Paused', COLORS.amber]
];

export const REQ_LOG = [
	['200', 'POST', '/v1/conversations', '38ms', '12:04:11'],
	['200', 'GET', '/v1/personas/maya', '12ms', '12:04:07'],
	['201', 'POST', '/v1/tickets', '96ms', '12:03:58'],
	['429', 'POST', '/v1/messages', '—', '12:03:40'],
	['200', 'GET', '/v1/knowledge/search', '142ms', '12:03:22']
];

// ---- Settings ----
export const TEAM = [
	['Sarah Whitfield', 'sarah@acme.com', 'Supervisor', 'Active', COLORS.violet],
	['Daniel Cho', 'daniel@acme.com', 'Admin', 'Active', COLORS.blue],
	['Grace Okafor', 'grace@acme.com', 'Agent', 'Active', COLORS.pink],
	['Robert Feld', 'robert@acme.com', 'Agent', 'Active', COLORS.green],
	['Priya Nair', 'priya@acme.com', 'Analyst', 'Invited', COLORS.amber]
];

export const SETTINGS_GROUPS = [
	['Organization', 'Acme Support · acme.com'],
	['Business hours', 'Mon–Fri, 08:00–20:00 ET · AI 24/7'],
	['Default persona', 'Maya — Customer Support'],
	['Escalation policy', 'Sentiment < −0.4 or explicit request'],
	['Data retention', 'Transcripts kept 90 days'],
	['Language', 'English (US) · auto-detect on']
];

// ---- Copilot ----
export const COPILOT_MACROS = [
	['Draft an empathetic apology', 'For delayed shipments'],
	['Summarize this conversation', 'TL;DR for handoff'],
	['Find refund policy', '§4.2 · 30-day window'],
	['Suggest next best action', 'Based on sentiment + history'],
	['Translate reply to Spanish', 'Preserve tone'],
	['Escalate with context', 'Auto-fill ticket']
];

export const COPILOT_HISTORY = [
	'What is the refund window for premier customers?',
	'How many open tickets does Acme have?',
	'Draft a follow-up email for the delayed order'
];
