"use client";

import { createTimeline, stagger } from "animejs";
import { useEffect, useRef, useState } from "react";

export const READY_EVENT = "totem:ready";

/** Tells the rest of the page the curtain is up. Safe to call more than once. */
function ready() {
	if (document.documentElement.dataset.ready === "true") return;
	document.documentElement.dataset.ready = "true";
	window.dispatchEvent(new Event(READY_EVENT));
}

const DOTS = 48;

/** Black, a dotted line that fills left to right with a count, then the dark lifts. About 1.6 s. */
export function Preloader() {
	const root = useRef<HTMLDivElement>(null);
	const count = useRef<HTMLSpanElement>(null);
	const [gone, setGone] = useState(false);

	useEffect(() => {
		const el = root.current;
		if (!el) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setGone(true);
			ready();
			return;
		}
		const n = { v: 0 };
		const tl = createTimeline({ onComplete: () => setGone(true) });
		tl.add(el.querySelectorAll(".pl-dot"), { opacity: [0.15, 1], duration: 160, delay: stagger(22) }, 0)
			.add(
				n,
				{
					v: 100,
					duration: DOTS * 22 + 160,
					ease: "linear",
					onUpdate: () => {
						if (count.current) count.current.textContent = String(Math.round(n.v)).padStart(3, "0");
					},
				},
				0,
			)
			.add(el.querySelector(".pl-inner") as Element, { opacity: [1, 0], duration: 350, ease: "inQuad" }, DOTS * 22 + 250)
			.call(ready, DOTS * 22 + 450)
			.add(el, { opacity: [1, 0], duration: 700, ease: "outQuad" }, DOTS * 22 + 450);
		const safety = window.setTimeout(() => {
			ready();
			setGone(true);
		}, 4500);
		return () => {
			tl.revert();
			window.clearTimeout(safety);
		};
	}, []);

	if (gone) return null;
	return (
		<div className="preloader" ref={root} aria-hidden="true">
			<div className="pl-inner">
				<div className="pl-line">
					{Array.from({ length: DOTS }, (_, i) => (
						<i key={i} className="pl-dot" />
					))}
				</div>
				<p className="mono label-sm pl-meta">
					<span>Totem · wiping the glass</span>
					<span ref={count} className="tabular">
						000
					</span>
				</p>
			</div>
		</div>
	);
}
