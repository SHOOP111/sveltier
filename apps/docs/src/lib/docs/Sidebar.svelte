<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { page } from '$app/state';
	import { List, ListItem, NavigationDrawer } from '@sveltier/ui';
	import { pageHref } from './href.js';
	import { NAV, toNavPath } from './nav.js';

	const current = $derived(toNavPath(page.url.pathname));

	/**
	 * Brings the link of the page being read into view, in the navigation beside the content and
	 * in the modal drawer as it opens. Only the navigation is scrolled, never the page, and a link
	 * already in view stays where it is.
	 */
	const reveal: Attachment<HTMLElement> = (node) => {
		// Read here, so this runs again on each page.
		void current;
		const scroller = node.closest<HTMLElement>('.sv-navigation-drawer__content, .sv-modal__body');
		if (!scroller) return;
		const centre = () => {
			const link = node.querySelector<HTMLElement>('[aria-current="page"]');
			if (!link) return;
			const area = scroller.getBoundingClientRect();
			const box = link.getBoundingClientRect();
			if (box.top >= area.top && box.bottom <= area.bottom) return;
			scroller.scrollTop += box.top - area.top - (area.height - box.height) / 2;
		};
		// After the links took the new page. A drawer that just opened moves focus to its first
		// link, and Safari scrolls to that link a frame later: once more after that.
		let frame = requestAnimationFrame(() => {
			centre();
			frame = requestAnimationFrame(() => (frame = requestAnimationFrame(centre)));
		});
		return () => cancelAnimationFrame(frame);
	};
</script>

<!--
	The library's drawer: beside the content from 960px up, and below that a modal drawer the app
	bar's menu button opens, which closes on Escape, a press beside it or a link followed.
-->
<NavigationDrawer aria-label="Documentation" class="docs-sidebar">
	<div {@attach reveal}>
		{#each NAV as group (group.title)}
			<div class="docs-sidebar__group">
				<h2 class="docs-sidebar__title">{group.title}</h2>
				<List nav density="dense">
					{#each group.items as item (item.path)}
						<ListItem
							title={item.title}
							href={pageHref(item.path)}
							active={current === item.path}
						/>
					{/each}
				</List>
			</div>
		{/each}
	</div>
</NavigationDrawer>
