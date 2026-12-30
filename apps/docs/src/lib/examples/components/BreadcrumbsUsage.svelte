<script>
	import { Breadcrumbs } from '@sveltier/ui';
</script>

<!-- The pages above this one as links, this page last. -->
<Breadcrumbs
	items={[
		{ label: 'Projects', href: '/projects' },
		{ label: 'Website redesign', href: '/projects/website' },
		{ label: 'Brief' }
	]}
/>
