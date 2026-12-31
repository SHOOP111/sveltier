<script lang="ts">
	// The search of the docs, in the library's own CommandPalette. The pages can be found at once;
	// their sections, props and error codes once search.json has arrived, which is fetched when the
	// search is about to open and not before.
	import { onMount, untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { Button, CommandPalette } from '@sveltier/ui';
	import { pageHref } from './href.js';
	import { toNavPath } from './nav.js';
	import { findEntries, searchEntries, type SearchEntry, type SearchIndex } from './search.js';

	const SEARCH =
		'M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3m0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10';

	let button = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);
	let open = $state(false);
	let query = $state('');
	let index = $state.raw<SearchIndex>();
	let loading = $state(false);
	let apple = $state(false);

	const entries = $derived(searchEntries(index));
	const found = $derived(findEntries(entries, query));
	// The page about CommandPalette shows one of its own, which takes the shortcut there.
	const taken = $derived(toNavPath(page.url.pathname).endsWith('overlays/command-palette'));

	onMount(() => {
		apple = /Mac|iPhone|iPad/.test(navigator.userAgent);
	});

	$effect(() => {
		if (open) untrack(load);
	});

	async function load() {
		if (index || loading) return;
		loading = true;
		try {
			const response = await fetch(pageHref('search.json'));
			if (response.ok) index = await response.json();
		} catch {
			// Offline: the pages can still be found, and the next opening tries again.
		} finally {
			loading = false;
		}
	}

	/** `/` opens it too, except where a slash is typed or something else is open. */
	function slash(event: KeyboardEvent) {
		if (event.key !== '/' || event.defaultPrevented || event.repeat) return;
		if (event.ctrlKey || event.metaKey || event.altKey) return;
		const target = event.target as HTMLElement;
		if (target.closest?.('input, textarea, select, [contenteditable], [popover]')) return;
		if (document.querySelector('dialog[open]')) return;
		event.preventDefault();
		button?.click();
	}

	function follow(entry: SearchEntry) {
		const href = pageHref(entry.path);
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- pageHref() calls resolve()
		void goto(entry.hash ? `${href}#${entry.hash}` : href);
	}
</script>

<svelte:window onkeydown={slash} />

<CommandPalette
	label="Search the docs"
	placeholder="A component, a prop, an error code"
	items={found}
	filter={false}
	shortcut={taken ? false : 'Mod+K'}
	{loading}
	onselect={follow}
	bind:open
	bind:query
>
	{#snippet trigger(attributes)}
		<Button
			{...attributes}
			bind:ref={button}
			class="docs-search"
			variant="outlined"
			color="neutral"
			size="sm"
			aria-keyshortcuts={taken ? '/' : `/ ${apple ? 'Meta' : 'Control'}+K`}
			onpointerenter={load}
			onfocus={load}
		>
			<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={SEARCH} /></svg>
			<span class="docs-search__label">Search docs</span>
			<kbd aria-hidden="true">{taken ? '/' : apple ? '⌘K' : 'Ctrl K'}</kbd>
		</Button>
	{/snippet}
</CommandPalette>
