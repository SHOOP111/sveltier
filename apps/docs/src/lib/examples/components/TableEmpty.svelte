<script lang="ts">
	import { Button, Table, type TableColumn } from '@sveltier/ui';

	type Message = { id: string; from: string; subject: string };
	let {
		messages,
		loading,
		onretry
	}: { messages: Message[]; loading: boolean; onretry: () => void } = $props();

	const columns: TableColumn<Message>[] = [
		{ key: 'from', label: 'From' },
		{ key: 'subject', label: 'Subject' }
	];
</script>

<!-- While loading, a bar runs along the top and the empty row says "Loading". -->
<Table caption="Messages" {columns} items={messages} itemKey="id" {loading}>
	{#snippet empty()}
		Nothing yet. <Button size="sm" variant="text" onclick={onretry}>Check again</Button>
	{/snippet}
</Table>
