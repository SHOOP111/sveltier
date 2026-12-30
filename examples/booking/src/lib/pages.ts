import { mdiCalendarPlus, mdiCardAccountDetailsOutline, mdiCog, mdiHomeOutline } from '@mdi/js';

// The app's destinations: along the bottom on a phone, across the bar on a wide screen.
export const PAGES = [
	{ label: 'Home', href: '/', icon: mdiHomeOutline },
	{ label: 'Book', href: '/book', icon: mdiCalendarPlus },
	{ label: 'Pass', href: '/pass', icon: mdiCardAccountDetailsOutline },
	{ label: 'Settings', href: '/settings', icon: mdiCog }
] as const;
