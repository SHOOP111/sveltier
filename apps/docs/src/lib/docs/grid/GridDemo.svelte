<script lang="ts">
	// Projects as cards: one a line on a phone, two from sm, three from md. Resize the window to
	// see the spans change.
	import { Card, Col, Row } from '@sveltier/ui';

	const PROJECTS = [
		{ name: 'Website redesign', note: 'Due in May', tasks: '18 tasks' },
		{ name: 'Mobile app', note: 'In beta', tasks: '42 tasks' },
		{ name: 'Brand guide', note: 'First draft', tasks: '7 tasks' }
	];
</script>

<div class="docs-demo">
	<Row>
		{#each PROJECTS as project (project.name)}
			<Col cols={12} sm={6} md={4}>
				<Card title={project.name} subtitle={project.note} level={3}>
					<p class="docs-figure">{project.tasks}</p>
				</Card>
			</Col>
		{/each}
	</Row>
</div>
