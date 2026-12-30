<script lang="ts">
	// An order's history: placed, packed, on its way, and its delivery still to come.
	import { Timeline, type TimelineItem } from '@sveltier/ui';

	const events: TimelineItem[] = [
		{ title: 'Order placed', time: '2026-11-07T09:30:00Z', description: 'Two chairs and a lamp' },
		{ title: 'Packed', time: '2026-11-07T13:12:00Z', description: 'In two parcels' },
		{ title: 'On its way', time: '2026-11-07T17:45:00Z', color: 'success', description: 'By van' },
		{
			title: 'Delivery',
			time: '2026-11-09T09:00:00Z',
			pending: true,
			description: 'To the front door'
		}
	];
</script>

<div class="docs-demo">
	<Timeline aria-label="Order history" items={events} />
</div>
