/**
 * How far a press reaches a control, in px on each axis from its centre: what a finger can land
 * on, which a pseudo-element can make larger than the box the control draws.
 */
export function pressTarget(control: Element): { width: number; height: number } {
	const box = control.getBoundingClientRect();
	const x = box.left + box.width / 2;
	const y = box.top + box.height / 2;
	const reach = (dx: number, dy: number) => {
		let steps = 0;
		while (
			steps < 100 &&
			control.contains(
				document.elementFromPoint(x + dx * (steps + 1) * 0.5, y + dy * (steps + 1) * 0.5)
			)
		) {
			steps += 1;
		}
		return steps * 0.5;
	};
	return { width: reach(-1, 0) + reach(1, 0), height: reach(0, -1) + reach(0, 1) };
}
