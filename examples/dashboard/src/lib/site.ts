// Sample data for the dashboard. Replace it with your own: a load function, a socket, an API.

export interface SitePage {
	id: string;
	title: string;
	path: string;
	/** Visits so far today. */
	visits: number;
	/** Visits yesterday, up to the same time of day. */
	before: number;
	signUps: number;
	/** Average time on the page, in seconds. */
	seconds: number;
}

export const CHANNELS = ['search', 'social', 'links'] as const;

export type Channel = (typeof CHANNELS)[number];

export interface Source {
	name: string;
	visits: number;
	before: number;
}

export const TOPICS = ['Question', 'Idea'] as const;
export const STATUSES = ['New', 'Answered', 'Closed'] as const;

export type Topic = (typeof TOPICS)[number];
export type Status = (typeof STATUSES)[number];

export interface Message {
	id: string;
	/** ISO date, 'YYYY-MM-DD', as every Sveltier date prop takes it. */
	date: string;
	from: string;
	topic: Topic;
	/** The page the message was sent from. */
	page: string;
	/** Hours until the first reply, or since the message came in when there is none yet. */
	wait: number;
	status: Status;
}

export const pages: SitePage[] = [
	{ id: 'home', title: 'Home', path: '/', visits: 4_812, before: 4_390, signUps: 96, seconds: 48 },
	{
		id: 'pricing',
		title: 'Pricing',
		path: '/pricing',
		visits: 1_736,
		before: 1_802,
		signUps: 121,
		seconds: 95
	},
	{
		id: 'guides',
		title: 'Guides',
		path: '/guides',
		visits: 2_954,
		before: 2_610,
		signUps: 38,
		seconds: 264
	},
	{
		id: 'templates',
		title: 'Templates',
		path: '/templates',
		visits: 1_208,
		before: 1_145,
		signUps: 64,
		seconds: 132
	},
	{
		id: 'blog',
		title: 'Blog',
		path: '/blog',
		visits: 2_317,
		before: 2_488,
		signUps: 17,
		seconds: 187
	},
	{
		id: 'careers',
		title: 'Careers',
		path: '/careers',
		visits: 342,
		before: 298,
		signUps: 0,
		seconds: 116
	},
	{
		id: 'contact',
		title: 'Contact',
		path: '/contact',
		visits: 418,
		before: 431,
		signUps: 9,
		seconds: 71
	}
];

export const sources: Record<Channel, Source[]> = {
	search: [
		{ name: 'Brand name', visits: 2_104, before: 1_980 },
		{ name: 'Guides', visits: 1_466, before: 1_290 },
		{ name: 'Templates', visits: 731, before: 754 },
		{ name: 'Everything else', visits: 512, before: 498 }
	],
	social: [
		{ name: 'Videos', visits: 884, before: 612 },
		{ name: 'Photos', visits: 640, before: 675 },
		{ name: 'Short posts', visits: 391, before: 402 },
		{ name: 'Groups', visits: 158, before: 131 }
	],
	links: [
		{ name: 'Newsletter', visits: 1_027, before: 340 },
		{ name: 'Partners', visits: 455, before: 471 },
		{ name: 'Directories', visits: 212, before: 205 },
		{ name: 'Podcasts', visits: 96, before: 118 }
	]
};

const PEOPLE = [
	'Alex Morgan',
	'Ana Ruiz',
	'Jamie Kerr',
	'Mei Tan',
	'Noor Aziz',
	'Oskar Lind',
	'Priya Nair',
	'Tomás Vega'
];

/** Thirty-six messages over the last weeks, newest first, the same on every load. */
export const messages: Message[] = Array.from({ length: 36 }, (_, i) => {
	const day = new Date(Date.UTC(2026, 11, 18 - Math.floor(i * 0.8)));
	return {
		id: `M-${4180 - i}`,
		date: day.toISOString().slice(0, 10),
		from: PEOPLE[(i * 5) % PEOPLE.length]!,
		topic: i % 3 === 0 ? 'Idea' : 'Question',
		page: pages[(i * 3) % pages.length]!.title,
		wait: 1 + ((i * 7) % 23),
		status: i < 3 ? 'New' : i % 9 === 4 ? 'Closed' : 'Answered'
	};
});

/** A count a few visits later, as it grows between two updates. */
export function grow(visits: number): number {
	return visits + Math.floor(Math.random() * 4);
}
