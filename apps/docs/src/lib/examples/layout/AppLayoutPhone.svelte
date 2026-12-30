<script>
	import { page } from '$app/state';
	import { mdiAccountGroup, mdiEmail, mdiFolder } from '@mdi/js';
	import {
		AppBar,
		AppFooter,
		AppLayout,
		BottomNavigation,
		List,
		ListItem,
		Main
	} from '@sveltier/ui';

	let { children } = $props();

	const pages = [
		{ label: 'Projects', href: '/projects', icon: mdiFolder },
		{ label: 'Messages', href: '/messages', icon: mdiEmail },
		{ label: 'People', href: '/people', icon: mdiAccountGroup }
	];
	// The page shown is current, in the bar and at the bottom alike.
	const items = $derived(
		pages.map((item) => ({ ...item, current: page.url.pathname.startsWith(item.href) }))
	);
</script>

<!-- The links of the bar, from the bottom navigation's breakpoint up. -->
{#snippet links()}
	<List nav>
		{#each items as item (item.href)}
			<ListItem title={item.label} href={item.href} active={item.current} />
		{/each}
	</List>
{/snippet}

<AppLayout>
	<AppBar nav={links}>
		{#snippet prepend()}<a href="/">Studio</a>{/snippet}
	</AppBar>
	<Main>{@render children()}</Main>
	<AppFooter>All changes saved</AppFooter>
	<!-- On a phone: the same destinations along the bottom, under the footer's line. -->
	<BottomNavigation {items} />
</AppLayout>
