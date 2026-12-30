<script lang="ts">
	// Dividers between stacked rows, and between controls in a row.
	import { Button, Divider } from '@sveltier/ui';
</script>

<div class="docs-demo">
	<div class="docs-divider-stack">
		<div class="docs-divider-row">
			<span>To do</span><span class="docs-num">12</span>
		</div>
		<Divider />
		<div class="docs-divider-row"><span>In progress</span><span class="docs-num">4</span></div>
		<Divider />
		<div class="docs-divider-row"><span>Done</span><span class="docs-num">31</span></div>
	</div>
	<div class="docs-divider-toolbar">
		<Button variant="text" size="sm">Day</Button>
		<Button variant="text" size="sm">Week</Button>
		<Divider orientation="vertical" />
		<Button variant="text" size="sm">Export</Button>
	</div>
</div>
