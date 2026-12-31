// The search over the docs: what can be found, and which of it comes first. The pages are known
// from the navigation; the rest (sections, props, error codes) comes from search.json, which
// search-index.ts writes at build time and the browser fetches when the search first opens.
import type { CommandItem } from '@sveltier/ui';
import { FLAT, NAV } from './nav.js';
import { rowId } from './row-id.js';

/** search.json: what the pages hold, by docs path. */
export interface SearchIndex {
	pages: Record<
		string,
		{
			/** The h2 headings: anchor and text. */
			sections: [id: string, title: string][];
			/** Components the page documents under another title, such as AppBar on App layout. */
			names?: string[];
			/** The API tables: label and the names of their rows. */
			tables?: [label: string, names: string[]][];
		}
	>;
	errors: [code: string, title: string][];
}

export interface SearchEntry extends CommandItem {
	group: string;
	/** Docs path, as in the navigation. */
	path: string;
	/** Anchor on the page. */
	hash?: string;
}

const DOCUMENT = 'M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m7 2H6v16h12V9h-5z';
const HASH =
	'M10 3 9.5 8H5v2h4.3l-.4 4H5v2h3.7L8 21h2l.7-5h4l-.7 5h2l.7-5H19v-2h-3l.4-4H20V8h-3.4l.6-5h-2l-.6 5h-4l.6-5zm.3 7h4l-.4 4h-4z';
const BRACES =
	'M8 3a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2H3v2h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2v-2H8v-5a2 2 0 0 0-2-2 2 2 0 0 0 2-2V5h2V3zm8 0a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1v2h-1a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2v-2h2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5h-2V3z';
const WARNING = 'M12 2 1 21h22zm0 4 7.5 13h-15zm-1 4v4h2v-4zm0 6v2h2v-2z';

/** Other names people know a page's subject by. */
const ALSO: Record<string, readonly string[]> = {
	'components/accordion': ['collapse', 'disclosure', 'expander'],
	'components/alert': ['banner', 'callout'],
	'components/chip': ['tag', 'pill'],
	'components/divider': ['separator'],
	'components/progress': ['spinner', 'loader', 'progress bar'],
	'components/segmented-control': ['toggle group', 'button toggle'],
	'components/skeleton': ['placeholder', 'shimmer'],
	'components/stepper': ['wizard', 'steps'],
	'components/table': ['data table', 'data grid'],
	'components/tree': ['tree view'],
	'forms/combobox': ['autocomplete', 'typeahead'],
	'forms/file-field': ['upload', 'dropzone'],
	'forms/otp-input': ['one-time code', 'verification code', '2fa'],
	'forms/select': ['dropdown', 'listbox', 'picker'],
	'forms/slider': ['range'],
	'forms/switch': ['toggle'],
	'forms/text-field': ['input', 'text input'],
	'getting-started/ai-agents': ['claude code', 'cursor', 'codex', 'copilot', 'llms.txt', 'mcp'],
	'getting-started/installation': ['install', 'setup', 'npm', 'pnpm'],
	'layout/app-layout': ['sidebar', 'shell', 'navbar', 'footer'],
	'layout/splitter': ['resizable', 'split pane'],
	'overlays/command-palette': ['command menu', 'search'],
	'overlays/dialog': ['modal', 'popup', 'confirm'],
	'overlays/menu': ['dropdown', 'dropdown menu'],
	'overlays/sheet': ['drawer', 'bottom sheet', 'side panel'],
	'overlays/toast': ['snackbar', 'notification'],
	theming: ['dark mode', 'light mode', 'theme'],
	'theming/contract': ['tokens', 'css variables']
};

const PAGES: SearchEntry[] = FLAT.map((item) => ({
	label: item.title,
	description: item.group,
	keywords: ALSO[item.path],
	icon: DOCUMENT,
	group: 'Pages',
	path: item.path
}));

/** Shown before anything is typed. */
const START: SearchEntry[] = PAGES.filter((entry) => entry.description === NAV[0]!.title).map(
	(entry) => ({ ...entry, description: undefined, group: NAV[0]!.title })
);

/** Everything the search finds; the pages alone until the index has arrived. */
export function searchEntries(index?: SearchIndex): SearchEntry[] {
	if (!index) return PAGES;
	const names: SearchEntry[] = [];
	const sections: SearchEntry[] = [];
	const props: SearchEntry[] = [];
	for (const { path, title } of FLAT) {
		const page = index.pages[path];
		if (!page) continue;
		for (const label of page.names ?? []) {
			names.push({ label, description: title, icon: DOCUMENT, group: 'Pages', path });
		}
		for (const [hash, label] of page.sections) {
			sections.push({ label, description: title, icon: HASH, group: 'Sections', path, hash });
		}
		for (const [table, rows] of page.tables ?? []) {
			// "Tabs props" names its page already; "TabsItem" does not say it is on Tabs.
			const description = table.startsWith(`${title} `) ? table : `${table} · ${title}`;
			for (const label of rows) {
				const hash = rowId(table, label);
				props.push({ label, description, icon: BRACES, group: 'Props and options', path, hash });
			}
		}
	}
	const errors = index.errors.map(([code, title]) => ({
		label: code,
		description: title,
		icon: WARNING,
		group: 'Errors',
		path: 'errors',
		hash: code
	}));
	return [...PAGES, ...names, ...sections, ...props, ...errors];
}

const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
/** Letters and digits only, so "date picker", "date-picker" and "DatePicker" are one name. */
const squash = (text: string) => fold(text).replace(/[^\p{L}\p{N}]+/gu, '');
/** The words of a name or a heading: "DatePicker" and "date picker" are both date and picker. */
const wordsOf = (text: string) =>
	text
		.replace(/(\p{Ll}|\p{N})(\p{Lu})/gu, '$1 $2')
		.split(/[^\p{L}\p{N}]+/u)
		.map(fold);

/** How well an entry answers a search: 0 for not at all. */
function score(entry: SearchEntry, words: string[], query: string): number {
	const label = fold(entry.label);
	const name = squash(entry.label);
	const keywords = (entry.keywords ?? []).map(fold);
	const own = [label, name, ...keywords].join(' ');
	const place = entry.description ?? '';
	// "DatePicker props" answers to datepicker, date, picker and props.
	const where = [...wordsOf(place), ...fold(place).split(/[^\p{L}\p{N}]+/u)];
	const isWhere = (word: string) => where.some((part) => part.startsWith(word));
	if (!words.every((word) => own.includes(word) || isWhere(word))) return 0;
	// The name of a page alone finds the page, not everything on it. An error is told by its title.
	if (entry.hash && entry.group !== 'Errors' && !words.some((word) => own.includes(word))) return 0;
	const whole = squash(query);
	const parts = wordsOf(entry.label);
	if (whole && name === whole) return 100;
	if (keywords.some((keyword) => squash(keyword) === whole)) return 98;
	if (whole && name.startsWith(whole)) return 80;
	if (words.every((word) => parts.some((part) => part.startsWith(word)))) return 60;
	if (whole && keywords.some((keyword) => squash(keyword).startsWith(whole))) return 50;
	// The name itself and the page it is on: "tabs onchange".
	if (words.includes(name)) return 45;
	if (words.every((word) => label.includes(word))) return 40;
	return 20;
}

/** Of two equal answers, a page comes before a section of it, and a section before a prop. */
const RANK: Record<string, number> = { Pages: 8, Errors: 6, Sections: 4 };
const LIMIT = 40;

/** The entries that answer a search, the best first; where to start when nothing is typed. */
export function findEntries(entries: readonly SearchEntry[], query: string): SearchEntry[] {
	const words = fold(query)
		.split(/[^\p{L}\p{N}]+/u)
		.filter(Boolean);
	if (words.length === 0) return START;
	return entries
		.map((entry) => ({ entry, points: score(entry, words, query) }))
		.filter(({ points }) => points > 0)
		.map(({ entry, points }) => ({
			entry,
			// A shorter name is the closer one: Button before ButtonGroup for "butt".
			points: points + (RANK[entry.group] ?? 0) - Math.min(entry.label.length, 99) / 100
		}))
		.sort((a, b) => b.points - a.points)
		.slice(0, LIMIT)
		.map(({ entry }) => entry);
}
