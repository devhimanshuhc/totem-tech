// Funnel events. In production these go to the analytics tool through window.dataLayer;
// with ?funnel in the URL the page also shows them live in a small panel (FunnelPanel).

export type FunnelStep =
	| "hero_view"
	| "audience_pick"
	| "offer_view"
	| "method_view"
	| "calculator_use"
	| "calculator_result"
	| "audit_click"
	| "form_start"
	| "form_submit";

export type FunnelEvent = { step: FunnelStep; detail?: string; at: number };

type Listener = (e: FunnelEvent) => void;
const listeners = new Set<Listener>();
const seen = new Set<string>();
const history: FunnelEvent[] = [];

declare global {
	interface Window {
		dataLayer?: unknown[];
	}
}

export function track(step: FunnelStep, detail?: string, { once = false } = {}) {
	if (typeof window === "undefined") return;
	const key = `${step}:${detail ?? ""}`;
	if (once && seen.has(key)) return;
	seen.add(key);
	const event: FunnelEvent = { step, detail, at: Date.now() };
	window.dataLayer = window.dataLayer ?? [];
	window.dataLayer.push({ event: `totem_${step}`, detail });
	history.push(event);
	for (const l of listeners) l(event);
}

/** Subscribe to events; events fired before subscribing are replayed first. */
export function onTrack(l: Listener) {
	for (const e of history) l(e);
	listeners.add(l);
	return () => {
		listeners.delete(l);
	};
}
