// The studio's state, shared by every page through a context set in the root layout.
// Sample data: replace it with your own, from a load function or an API.
import { createContext } from 'svelte';
import { addDays, nextOpenDay, today } from './dates.js';

export const KINDS = ['Stretch', 'Strength', 'Calm'] as const;

export type Kind = (typeof KINDS)[number];

export interface StudioClass {
	id: string;
	name: string;
	kind: Kind;
	teacher: string;
	minutes: number;
	/** Start times, each with the places left. */
	times: { time: string; left: number }[];
}

export interface Booking {
	id: string;
	/** ISO date, 'YYYY-MM-DD', as every Sveltier date prop takes it. */
	date: string;
	time: string;
	name: string;
	teacher: string;
	places: number;
}

/** The member of this demo. */
export const MEMBER = { name: 'Alex Morgan', number: 'DB48210093', since: 'March 2025' };

/** How far ahead a class can be booked, in days. */
export const DAYS_AHEAD = 30;

/** The most places one booking takes. */
export const MAX_PLACES = 4;

export const classes: StudioClass[] = [
	{
		id: 'morning-flow',
		name: 'Morning flow',
		kind: 'Stretch',
		teacher: 'Amira Haddad',
		minutes: 45,
		times: [
			{ time: '07:00', left: 4 },
			{ time: '08:30', left: 9 }
		]
	},
	{
		id: 'long-stretch',
		name: 'Long stretch',
		kind: 'Stretch',
		teacher: 'Jonas Becker',
		minutes: 60,
		times: [
			{ time: '12:15', left: 6 },
			{ time: '18:00', left: 0 }
		]
	},
	{
		id: 'kettlebells',
		name: 'Kettlebells',
		kind: 'Strength',
		teacher: 'Lucía Fernández',
		minutes: 50,
		times: [
			{ time: '06:30', left: 3 },
			{ time: '17:30', left: 2 },
			{ time: '19:00', left: 7 }
		]
	},
	{
		id: 'climbing-basics',
		name: 'Climbing basics',
		kind: 'Strength',
		teacher: 'Minh Tran',
		minutes: 90,
		times: [
			{ time: '10:00', left: 5 },
			{ time: '16:00', left: 1 }
		]
	},
	{
		id: 'evening-breath',
		name: 'Evening breath',
		kind: 'Calm',
		teacher: 'Sofia Rossi',
		minutes: 30,
		times: [
			{ time: '20:00', left: 8 },
			{ time: '21:00', left: 10 }
		]
	}
];

function sample(): Booking[] {
	const start = today();
	const book = (id: string, days: number, classId: string, at: number): Booking => {
		const { name, teacher, times } = classes.find((c) => c.id === classId)!;
		return {
			id,
			date: nextOpenDay(addDays(start, days)),
			time: times[at]!.time,
			name,
			teacher,
			places: 1
		};
	};
	return [
		book('b4', 2, 'morning-flow', 1),
		book('b5', 5, 'climbing-basics', 0),
		book('b3', -3, 'evening-breath', 0),
		book('b2', -6, 'kettlebells', 1),
		book('b1', -10, 'morning-flow', 0)
	];
}

const byTime = (a: Booking, b: Booking) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`);

export class Studio {
	bookings = $state<Booking[]>(sample());
	paused = $state(false);
	/** Classes the member wants to take in a month. */
	goal = $state(8);
	remindDayBefore = $state(true);
	remindHourBefore = $state(false);
	newsletter = $state(true);
	#next = 6;

	/** The classes still to come, the nearest first. */
	upcoming = $derived(this.bookings.filter((b) => b.date >= today()).toSorted(byTime));
	/** The classes taken, the latest first. */
	past = $derived(this.bookings.filter((b) => b.date < today()).toSorted((a, b) => byTime(b, a)));

	book(chosen: StudioClass, date: string, time: string, places: number): Booking {
		const booking: Booking = {
			id: `b${this.#next++}`,
			date,
			time,
			name: chosen.name,
			teacher: chosen.teacher,
			places
		};
		this.bookings = [...this.bookings, booking];
		return booking;
	}

	cancel(booking: Booking): void {
		this.bookings = this.bookings.filter((b) => b.id !== booking.id);
	}

	/** Puts a cancelled booking back. */
	restore(booking: Booking): void {
		this.bookings = [...this.bookings, booking];
	}
}

export const [getStudio, setStudio] = createContext<Studio>();
