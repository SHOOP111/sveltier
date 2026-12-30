<script lang="ts">
	import { FileField } from '@sveltier/ui';

	let photos = $state<File[]>([]);
</script>

<!-- A taller box to drop on, for several files at once. -->
<FileField
	label="Photos"
	name="photos"
	accept="image/*"
	multiple
	drop
	hint="Pictures of the space, twelve at most"
	rules={[(files) => files.length <= 12 || 'Choose twelve photos at most']}
	bind:files={photos}
/>
