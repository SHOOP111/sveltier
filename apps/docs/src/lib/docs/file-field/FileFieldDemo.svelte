<script lang="ts">
	// A backup to restore beside a drop zone for photos. Nothing leaves the browser.
	import { FileField } from '@sveltier/ui';

	let backup = $state<File[]>([]);
	let photos = $state<File[]>([]);
</script>

<div class="docs-demo">
	<div class="docs-grid-2">
		<FileField
			label="Backup"
			name="backup"
			accept=".json,application/json"
			hint="The file Export made"
			bind:files={backup}
		/>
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
	</div>
	<p class="docs-dim">
		{backup.length + photos.length} file{backup.length + photos.length === 1 ? '' : 's'} chosen, read
		only in this browser.
	</p>
</div>
