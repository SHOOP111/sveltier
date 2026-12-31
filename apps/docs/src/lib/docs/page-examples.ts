// The code samples of each docs page, read from the page itself, so the docs for agents carry
// every sample the site shows, under the heading of its section, and never fall behind it.
const PAGES = import.meta.glob<string>('/src/routes/**/+page.svelte', {
	query: '?raw',
	import: 'default',
	eager: true
});
const MODULES = import.meta.glob<Record<string, unknown>>('../snippets/*.ts', { eager: true });

/** Every code sample, by the name the pages import it under. */
const SNIPPETS = new Map(
	Object.values(MODULES).flatMap((module) =>
		Object.entries(module).filter(
			(entry): entry is [string, string] => typeof entry[1] === 'string'
		)
	)
);

export interface PageExample {
	/** The heading of the section the sample is in. */
	section: string;
	/** The sample's caption on the page, usually a file name. */
	title?: string;
	lang: string;
	code: string;
}

const ENTITIES: Record<string, string> = { lt: '<', gt: '>', amp: '&', lbrace: '{', rbrace: '}' };

/** The text of a piece of markup, on one line. */
export const text = (html: string) =>
	html
		.replace(/<[^>]+>/g, '')
		.replace(/&(lt|gt|amp|lbrace|rbrace);/g, (_, name: string) => ENTITIES[name]!)
		.replace(/\s+/g, ' ')
		.trim();
const attribute = (tag: string, name: string) => new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1];

/** The source of the page at a docs path, a page of its own or one of a `[parameter]` route. */
export function pageSource(path: string): string | undefined {
	const at = (route: string) =>
		Object.entries(PAGES).find(([file]) => file.endsWith(`)/${route}/+page.svelte`))?.[1];
	const parent = path.split('/').slice(0, -1).join('/');
	const dynamic = Object.entries(PAGES).find(
		([file]) => parent && file.includes(`)/${parent}/[`) && file.endsWith(']/+page.svelte')
	)?.[1];
	return at(path) ?? dynamic;
}

/** The samples of the page at a docs path, in page order, with the section each is in. */
export function pageExamples(path: string): PageExample[] {
	const source = pageSource(path);
	if (!source) return [];
	const examples: PageExample[] = [];
	let section = '';
	for (const match of source.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>|<Code\b([^>]*?)\/>/g)) {
		if (match[1] !== undefined) {
			section = text(match[1]);
			continue;
		}
		const tag = match[2]!;
		const name = /\bcode=\{(\w+)\}/.exec(tag)?.[1];
		const code = name && SNIPPETS.get(name);
		if (!code) continue;
		examples.push({
			section,
			title: attribute(tag, 'title'),
			lang: attribute(tag, 'lang') ?? 'svelte',
			code: code.trimEnd()
		});
	}
	return examples;
}
