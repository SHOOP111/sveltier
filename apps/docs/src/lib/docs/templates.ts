// The example apps the Templates page shows, each with its screenshot.
import type { asset } from '$app/paths';

export interface Template {
	id: string;
	name: string;
	pack: string;
	summary: string;
	shows: string;
	/** The screenshot, in `static/templates`. */
	image: Parameters<typeof asset>[0];
	/** The file StackBlitz opens first. */
	file: string;
	/** The screenshot's size in CSS pixels, so the page keeps its place while it loads. */
	width: number;
	height: number;
	phone?: boolean;
}

export const TEMPLATES: Template[] = [
	{
		id: 'starter',
		image: 'templates/starter.webp',
		name: 'Starter',
		pack: 'Monolith',
		summary: 'The smallest real app: a frame with a drawer, an invoices page and settings.',
		shows:
			'AppLayout, Card, a Table that stacks on a phone, a Dialog with a validated Form, a toast with Undo, light and dark mode.',
		file: 'src/routes/+page.svelte',
		width: 1280,
		height: 800
	},
	{
		id: 'dashboard',
		image: 'templates/dashboard.webp',
		name: 'Dashboard',
		pack: 'Monolith',
		summary: 'A desktop-first dashboard for a website, with visits that count up as they come in.',
		shows:
			'Amount and Delta in KPI cards, a Table that sorts and opens a row, Tabs, Chips as filters, a date range, a command palette on Ctrl+K, pagination.',
		file: 'src/routes/+page.svelte',
		width: 1280,
		height: 800
	},
	{
		id: 'booking',
		image: 'templates/booking.webp',
		name: 'Booking',
		pack: 'Milano',
		summary: 'A phone-first app to book classes at a small studio, in three steps.',
		shows:
			'BottomNavigation, a Stepper, a DatePicker with closed days, times that fill up in a RadioGroup, a cancelled class with Undo, a pass with SecureMask, a Slider and switches.',
		file: 'src/routes/book/+page.svelte',
		width: 390,
		height: 844,
		phone: true
	},
	{
		id: 'checkout',
		image: 'templates/checkout.webp',
		name: 'Checkout',
		pack: 'Maison',
		summary: 'A one-page checkout: the order, the address, delivery, payment and a receipt.',
		shows:
			'A Form that checks as the customer goes, rules for a postcode and a card number, RadioGroup, NativeSelect, a NumberField per line, Ledger totals and a busy Button.',
		file: 'src/routes/+page.svelte',
		width: 1280,
		height: 800
	},
	{
		id: 'wallet',
		image: 'templates/wallet.webp',
		name: 'Wallet',
		pack: 'Aurora',
		summary: 'A phone-first wallet with a send-money flow from recipient to receipt.',
		shows:
			'BottomNavigation, amounts masked at a tap, a Stepper, AmountInput, PinPad, Receipt, SecureMask, switches and a Slider.',
		file: 'src/routes/send/+page.svelte',
		width: 390,
		height: 844,
		phone: true
	}
];
