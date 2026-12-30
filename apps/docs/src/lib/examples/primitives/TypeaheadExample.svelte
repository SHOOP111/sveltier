<script>
	import { rovingFocus, typeahead } from '@sveltier/ui';
</script>

<ul
	role="listbox"
	aria-label="Country"
	{@attach rovingFocus({ orientation: 'vertical' })}
	{@attach typeahead()}
>
	<li role="option" data-sv-item aria-selected="true">Egypt</li>
	<li role="option" data-sv-item aria-selected="false">Portugal</li>
	…
</ul>
