<script>
	import { Button } from '@sveltier/ui';

	let { onCreate, onDelete } = $props();
</script>

<Button onclick={onCreate}>New project</Button>
<Button variant="outlined" color="error" onclick={onDelete}>Delete project</Button>
