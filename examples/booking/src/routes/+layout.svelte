<script lang="ts">
	// Milano's fonts: Bodoni Moda for headings, Titillium Web for the interface, IBM Plex Mono for
	// data.
	import '@fontsource-variable/bodoni-moda/opsz.css';
	import '@fontsource/titillium-web/400.css';
	import '@fontsource/titillium-web/600.css';
	import '@fontsource/titillium-web/700.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import { page } from '$app/state';
	import {
		AppBar,
		AppLayout,
		BottomNavigation,
		List,
		ListItem,
		Main,
		UIProvider
	} from '@sveltier/ui';
	import { milano } from '@sveltier/ui/themes/milano';
	import { PAGES } from '#lib/pages.js';
	import { setStudio, Studio } from '#lib/studio.svelte.js';

	let { children } = $props();

	setStudio(new Studio());

	// The page shown is current, along the bottom and across the bar alike.
	const items = $derived(
		PAGES.map((item) => ({
			...item,
			current:
				item.href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(item.href)
		}))
	);
</script>

{#snippet links()}
	<List nav>
		{#each items as item (item.href)}
			<ListItem title={item.label} href={item.href} active={item.current} />
		{/each}
	</List>
{/snippet}

<UIProvider themes={milano}>
	<AppLayout>
		<AppBar title="Daybreak" nav={links} />
		<Main>
			<div class="column">{@render children()}</div>
		</Main>
		<!-- On a phone, the destinations along the bottom; from 960px up, in the bar. -->
		<BottomNavigation {items} />
	</AppLayout>
</UIProvider>

<style>
	/* A phone-wide column, centred on a wide screen. */
	.column {
		box-sizing: border-box;
		inline-size: 100%;
		max-inline-size: 36rem;
		margin-inline: auto;
		padding: var(--sv-space-21);
	}
</style>
