/** What takes a press itself: the control, or a button the app put in the field. */
export const FOCUSABLE = 'input, textarea, select, button, a[href], [tabindex]';

/**
 * Whether a click is one on the control's own box, for the fields that open a list from anywhere
 * in it. What the app put in the box keeps its presses: a button, a dialog, another field.
 */
export function pressesBox(event: MouseEvent, control: Element | null): boolean {
	const target = event.target as Element;
	const box = control?.closest('.sv-field__box');
	if (!box || target.closest('.sv-field__box') !== box) return false;
	const hit = target.closest(`${FOCUSABLE}, label, summary, dialog, [popover]`);
	return !hit || hit === control || !box.contains(hit);
}
