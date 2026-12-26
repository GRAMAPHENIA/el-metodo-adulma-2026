import { flushSync } from 'react-dom';

/** Aplica un cambio de estado con un fundido, si el navegador lo permite. */
export function withViewTransition(update: () => void) {
	const reduceMotion = window.matchMedia(
		'(prefers-reduced-motion: reduce)',
	).matches;

	if (reduceMotion || !('startViewTransition' in document)) {
		update();
		return;
	}

	const transition = document.startViewTransition(() => flushSync(update));

	// Si otra transición la interrumpe, el estado ya quedó aplicado.
	transition.ready.catch(() => undefined);
	transition.finished.catch(() => undefined);
}
