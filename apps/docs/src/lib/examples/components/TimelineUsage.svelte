<script lang="ts">
	import { Timeline, type TimelineItem } from '@sveltier/ui';

	const events: TimelineItem[] = [
		{ title: 'Order placed', time: '2026-11-07T09:30:00Z', description: 'Two chairs and a lamp' },
		{ title: 'On its way', time: '2026-11-07T17:45:00Z', color: 'success' },
		{ title: 'Delivery', time: '2026-11-09T09:00:00Z', pending: true }
	];
</script>

<Timeline aria-label="Order history" items={events} />
