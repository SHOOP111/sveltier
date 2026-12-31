import { json } from '@sveltejs/kit';
import { searchIndex } from '#lib/docs/search-index.js';

export const prerender = true;

/** What the search of the docs finds, besides the pages themselves. */
export const GET = () => json(searchIndex());
