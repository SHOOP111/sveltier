<script>
	import { Avatar, Button, Card } from '@sveltier/ui';
</script>

<Card title="Website redesign" subtitle="Due in May" level={3}>
	{#snippet prepend()}<Avatar color="success">WR</Avatar>{/snippet}
	<p>12 of 18 tasks done</p>
	{#snippet actions()}
		<Button variant="tonal">Open board</Button>
		<Button variant="text">Share</Button>
	{/snippet}
</Card>
