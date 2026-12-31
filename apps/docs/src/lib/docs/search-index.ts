// search.json, made at build time from the pages' own source, so it cannot fall behind them: the
// h2 headings, the API tables under them, the components and the error codes.
import { ERROR_CODES } from '@sveltier/ui';
import { tables } from 'virtual:sveltier-api';
import * as written from './api.js';
import type { ApiRow } from './api.js';
import builder from '../builder/ThemeBuilder.svelte?raw';
import { FAQ } from './faq.js';
import { documentedNames } from './llms.js';
import { FLAT } from './nav.js';
import { pageSource, text } from './page-examples.js';
import type { SearchIndex } from './search.js';
import { TEMPLATES } from './templates.js';

/** The sections of pages that write their headings from data, or in a component. */
const FROM_DATA: Record<string, [string, string][]> = {
	'getting-started/faq': FAQ.map(({ id, question }) => [id, question]),
	'getting-started/templates': TEMPLATES.map(({ id, name }) => [`${id}-title`, name]),
	'tools/theme-builder': sections(builder)
};

const WRITTEN: Partial<Record<string, ApiRow[]>> = written;

function sections(source: string): [string, string][] {
	return [...source.matchAll(/<h2\b[^>]*?\bid="([^"{}]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(
		([, id, title]) => [id!, text(title!)]
	);
}

function apiTables(source: string): [string, string[]][] {
	const types = new Map(
		[...source.matchAll(/import (\w+) from 'virtual:sveltier-api\/(\w+)'/g)].map(
			([, name, type]) => [name!, type!]
		)
	);
	return [...source.matchAll(/<ApiTable\b([^>]*?)\/>/g)].flatMap(([, attributes]) => {
		const label = /\blabel="([^"]+)"/.exec(attributes!)?.[1];
		const name = /\brows=\{(\w+)\}/.exec(attributes!)?.[1] ?? '';
		// A table generated from the types, or one of those written by hand in api.ts.
		const rows = tables[types.get(name) ?? ''] ?? WRITTEN[name];
		return label && rows ? [[label, rows.map((row) => row.name)] as [string, string[]]] : [];
	});
}

export function searchIndex(): SearchIndex {
	const pages: SearchIndex['pages'] = {};
	for (const { path, title } of FLAT) {
		const source = pageSource(path);
		if (!source) throw new Error(`The search index found no page at ${path}.`);
		const found = [...sections(source), ...(FROM_DATA[path] ?? [])];
		const names = documentedNames(path).filter(
			(name) => name !== title && !found.some(([, section]) => section === name)
		);
		const api = apiTables(source);
		pages[path] = {
			sections: found,
			...(names.length ? { names } : {}),
			...(api.length ? { tables: api } : {})
		};
	}
	return {
		pages,
		errors: Object.entries(ERROR_CODES).map(([code, entry]) => [code, entry.title])
	};
}
