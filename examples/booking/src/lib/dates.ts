/** Today in the user's time zone, as an ISO date: 'en-CA' writes dates as YYYY-MM-DD. */
export function today(): string {
	return new Date().toLocaleDateString('en-CA');
}

/** The ISO date a number of days after another. */
export function addDays(date: string, days: number): string {
	const day = new Date(`${date}T12:00:00Z`);
	day.setUTCDate(day.getUTCDate() + days);
	return day.toISOString().slice(0, 10);
}

/** Whether the studio is closed on this date: every Sunday. */
export function isClosed(date: string): boolean {
	return new Date(`${date}T12:00:00Z`).getUTCDay() === 0;
}

/** The first day from this one on which the studio is open. */
export function nextOpenDay(date: string): string {
	return isClosed(date) ? addDays(date, 1) : date;
}

const DAY = new Intl.DateTimeFormat('en', {
	weekday: 'long',
	day: 'numeric',
	month: 'long',
	timeZone: 'UTC'
});

/** A day as a heading reads it: "Friday, December 18". */
export function dayName(date: string): string {
	return DAY.format(new Date(`${date}T12:00:00Z`));
}
