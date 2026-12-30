<script>
	import { spring } from '@sveltier/ui';
	const visits = spring(24819, 'gentle');
</script>

<button type="button" onclick={() => (visits.target += 1000)}>Add 1,000</button>

<!-- target is where it is going; current is what to show. -->
<p class="count">{Math.round(visits.current)}</p>
