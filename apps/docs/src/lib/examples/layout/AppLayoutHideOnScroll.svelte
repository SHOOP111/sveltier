<script>
	import { mdiAccountGroup, mdiEmail, mdiFolder } from '@mdi/js';
	import { AppBar, AppFooter, AppLayout, BottomNavigation, Main } from '@sveltier/ui';

	let { children } = $props();

	const items = [
		{ label: 'Projects', href: '/projects', icon: mdiFolder, current: true },
		{ label: 'Messages', href: '/messages', icon: mdiEmail },
		{ label: 'People', href: '/people', icon: mdiAccountGroup }
	];
</script>

<!-- Below 960px, the bars give the page the whole screen while it is read on. -->
<AppLayout>
	<AppBar title="Studio" hideOnScroll="md" />
	<Main>{@render children()}</Main>
	<AppFooter sticky hideOnScroll="md">All changes saved</AppFooter>
	<BottomNavigation {items} hideOnScroll="md" />
</AppLayout>
