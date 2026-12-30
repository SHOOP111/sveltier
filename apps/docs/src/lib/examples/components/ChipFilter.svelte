<script>
	import { Chip } from '@sveltier/ui';
	let images = $state(true);
	let documents = $state(false);
</script>

<Chip bind:selected={images}>Images</Chip>
<Chip bind:selected={documents}>Documents</Chip>
