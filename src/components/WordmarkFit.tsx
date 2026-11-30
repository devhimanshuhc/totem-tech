"use client";

import { useEffect } from "react";

/**
 * Sizes every big TOTEM wordmark ([data-fit]) so it fills its container's width exactly,
 * measured in the font that actually loaded. Fixed vw sizes can't do this: how wide the expanded
 * face renders depends on the browser, so a size that fits one screen runs off the edge on another.
 */
export function WordmarkFit() {
	useEffect(() => {
		const fit = () => {
			for (const el of document.querySelectorAll<HTMLElement>("[data-fit]")) {
				el.style.fontSize = "100px";
				const letters = Array.from(el.querySelectorAll<HTMLElement>(".wordmark-mask"));
				const natural = letters.reduce((w, l) => w + l.getBoundingClientRect().width, 0);
				const cs = getComputedStyle(el);
				const room = el.clientWidth - Number.parseFloat(cs.paddingLeft) - Number.parseFloat(cs.paddingRight);
				if (natural > 0 && room > 0) {
					const size = Math.floor((100 * room * 0.96) / natural);
					el.style.fontSize = `${size}px`;
					// let neighbours (the hero's label row) sit just above the wordmark
					el.parentElement?.style.setProperty("--wm", `${size}px`);
				}
			}
		};
		fit();
		document.fonts?.ready.then(fit);
		window.addEventListener("resize", fit);
		return () => window.removeEventListener("resize", fit);
	}, []);
	return null;
}
