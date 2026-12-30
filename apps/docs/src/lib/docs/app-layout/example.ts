// The example app of the App layout page: a small team's workspace whose pages are routes under
// /examples/app-layout/[corner]/[page]. The corner says which part is written first.

export const CORNERS = ['bar', 'drawer'] as const;
export type Corner = (typeof CORNERS)[number];

export interface ExamplePage {
	id: string;
	title: string;
	/** SVG path data on a 24px grid. */
	icon: string;
}

export const PAGES: ExamplePage[] = [
	{ id: 'overview', title: 'Overview', icon: 'M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z' },
	{ id: 'projects', title: 'Projects', icon: 'M3 5h7l2 2h9v12H3z' },
	{
		id: 'messages',
		title: 'Messages',
		icon: 'M3 6h18v12H3zm2 2v.5l7 4.5 7-4.5V8zm0 2.9V16h14v-5.1l-7 4.5z'
	},
	{ id: 'files', title: 'Files', icon: 'M6 2h8l5 5v15H6zm2 2v16h9V8h-4V4z' },
	{
		id: 'settings',
		title: 'Settings',
		icon: 'M3 6h10v2H3zm14 0h4v2h-4zm-2-2h2v6h-2zM3 16h4v2H3zm8 0h10v2H11zm-2-2h2v6H9z'
	}
];
