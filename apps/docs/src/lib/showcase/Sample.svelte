<script lang="ts">
	// A sample screen rendered in each theme, built from the library's own components: app
	// chrome, a figure with a chart, a form, a ticket and its seats, a list of posts and a status.
	import {
		Alert,
		Amount,
		Avatar,
		Button,
		Card,
		Checkbox,
		Chip,
		Delta,
		List,
		ListItem,
		ProgressLinear,
		SegmentedControl,
		Switch,
		TextField
	} from '@sveltier/ui';
	import './sample.css';

	const uid = $props.id();
	const periods = ['Week', 'Month', 'Year'] as const;
	type Period = (typeof periods)[number];

	const SERIES: Record<Period, number[]> = {
		Week: [40, 44, 42, 47, 45, 51, 49, 55, 53, 58, 62, 61],
		Month: [30, 34, 31, 38, 36, 35, 42, 47, 44, 52, 57, 63],
		Year: [12, 18, 15, 24, 29, 26, 35, 41, 39, 50, 58, 66]
	};
	const SECTIONS = [
		{ id: 'visits', label: 'Overview' },
		{ id: 'invite', label: 'People' },
		{ id: 'event', label: 'Events' }
	];
	const POSTS = [
		{
			id: 'homepage',
			title: 'A calmer homepage',
			when: 'Today, 09:32',
			status: 'Published',
			color: 'success',
			visits: 1290
		},
		{
			id: 'tools',
			title: 'Five small tools we use',
			when: 'Yesterday',
			status: 'Featured',
			color: 'info',
			visits: 8400
		},
		{
			id: 'planning',
			title: 'How we plan a week',
			when: 'Oct 21',
			status: 'In review',
			color: 'warning',
			visits: null
		}
	] as const;

	let period = $state<Period>('Week');
	let name = $state('Alex Morgan');
	let email = $state('alex@example.com');
	let canEdit = $state(true);
	let copy = $state(false);
	let toast = $state(true);

	const points = $derived.by(() => {
		const data = SERIES[period];
		const max = Math.max(...data);
		const min = Math.min(...data);
		return data.map((v, i) => [(i / (data.length - 1)) * 300, 70 - ((v - min) / (max - min)) * 60]);
	});
	const line = $derived(points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(''));
</script>

<div class="smp">
	<header class="smp-bar">
		<span class="smp-brand"><span class="smp-logo" aria-hidden="true"></span>Northwind</span>
		<nav class="smp-tabs" aria-label="Sample sections">
			{#each SECTIONS as section, i (section.id)}
				<Button
					href="#{uid}-{section.id}"
					variant={i === 0 ? 'tonal' : 'text'}
					color="neutral"
					size="sm"
					aria-current={i === 0 ? 'page' : undefined}>{section.label}</Button
				>
			{/each}
		</nav>
		<Avatar size="sm" class="smp-avatar">AM</Avatar>
	</header>

	<Card id="{uid}-visits" class="smp-visits" title="Visits" level={3}>
		{#snippet append()}
			<SegmentedControl
				aria-label="Period"
				size="sm"
				options={periods.map((value) => ({ value, label: value }))}
				bind:value={period}
			/>
		{/snippet}
		<Amount value={248190} font="inherit" class="smp-figure" />
		<p class="smp-delta">
			<Chip color="up">
				<Delta value={0.0184} arrow format={{ style: 'percent', minimumFractionDigits: 2 }} />
			</Chip>
			<span class="smp-muted">
				<Delta value={4481} />
				this {period.toLowerCase()}
			</span>
		</p>
		<svg class="smp-spark" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
			<defs>
				<linearGradient id="{uid}-fill" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" style:stop-color="var(--sv-color-primary)" stop-opacity="0.22" />
					<stop offset="1" style:stop-color="var(--sv-color-primary)" stop-opacity="0" />
				</linearGradient>
			</defs>
			<path d="{line}L300 80L0 80Z" fill="url(#{uid}-fill)" />
			<path d={line} class="smp-spark__line" />
		</svg>
		<dl class="smp-stats">
			<div>
				<dt>Readers</dt>
				<dd><Amount value={48000} /></dd>
			</div>
			<div>
				<dt>Sign-ups</dt>
				<dd><Amount value={1254} /></dd>
			</div>
			<div>
				<dt>Pages read</dt>
				<dd><Amount value={198936} /></dd>
			</div>
		</dl>
	</Card>

	<Card id="{uid}-invite" class="smp-form" title="Invite someone" level={3}>
		<div class="smp-fields">
			<TextField label="Name" autocomplete="off" bind:value={name} />
			<TextField
				label="Email"
				type="email"
				autocomplete="off"
				hint={canEdit ? 'Can read and edit' : 'Can read only'}
				bind:value={email}
			/>
			<div class="smp-row">
				<Checkbox label="Send me a copy" bind:checked={copy} />
				<Switch label="Can edit" bind:checked={canEdit} />
			</div>
		</div>
		{#snippet actions()}
			<Button variant="text" color="neutral">Cancel</Button>
			<Button onclick={() => (toast = true)}>Send invitation</Button>
		{/snippet}
	</Card>

	<Card id="{uid}-event" class="smp-event" title="Next event" level={3}>
		<div class="smp-ticket" aria-label="Ticket to the Spring meetup, 14 May at 18:00" role="img">
			<span class="smp-ticket__name">Spring <em>meetup</em></span>
			<span class="smp-ticket__date">14 May · 18:00</span>
			<span class="smp-ticket__meta"><span>Alex Morgan</span><span>Row 4</span></span>
		</div>
		<div class="smp-seats">
			<div class="smp-row smp-row--between">
				<span class="smp-muted">Seats taken</span>
				<span><Amount value={34} /> / <Amount value={100} /></span>
			</div>
			<ProgressLinear value={34} label="Seats taken" />
		</div>
		{#snippet actions()}
			<Button variant="outlined" color="neutral">Add to calendar</Button>
			<Button variant="text">Details</Button>
		{/snippet}
	</Card>

	<Card class="smp-activity" title="Latest posts" level={3}>
		<List density="compact" class="smp-list">
			{#each POSTS as post (post.id)}
				<ListItem title={post.title} subtitle={post.when}>
					{#snippet append()}
						<span class="smp-entry">
							<Chip color={post.color} class="smp-status">{post.status}</Chip>
							{#if post.visits}
								<Delta value={post.visits} class="smp-sum" />
							{:else}
								<span class="smp-sum smp-muted">Soon</span>
							{/if}
						</span>
					{/snippet}
				</ListItem>
			{/each}
		</List>
		<p class="smp-total">
			<span>Visits to new posts</span><Delta value={9690} />
		</p>
	</Card>

	{#if toast}
		<Alert type="success" variant="elevated" density="compact" class="smp-toast">
			Invitation sent
			<Button variant="text" size="sm" flush class="smp-undo" onclick={() => (toast = false)}
				>Undo</Button
			>
		</Alert>
	{/if}
</div>
