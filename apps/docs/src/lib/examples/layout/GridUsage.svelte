<script>
	import { Card, Col, Container, Row } from '@sveltier/ui';

	const projects = [
		{ id: 1, name: 'Website redesign', note: 'Due in May' },
		{ id: 2, name: 'Mobile app', note: 'In beta' },
		{ id: 3, name: 'Brand guide', note: 'First draft' }
	];
</script>

<Container>
	<!-- One card a line on a phone, two from sm (600px), three from md (960px). -->
	<Row>
		{#each projects as project (project.id)}
			<Col cols={12} sm={6} md={4}>
				<Card title={project.name} subtitle={project.note} />
			</Col>
		{/each}
	</Row>
</Container>
