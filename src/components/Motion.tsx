"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * The page's quiet motion layer, driven by attributes:
 *   [data-split]   heading lines rise out of a mask once, at the reading line
 *   [data-words]   words go from faint to ink as the line scrolls through the screen
 *   [data-reveal]  a picture or panel opens from a smaller rounded window, scrubbed
 *   [data-count]   a number counts up once
 */
export function Motion() {
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const ctx = gsap.context(() => {
			for (const el of gsap.utils.toArray<HTMLElement>("[data-split]")) {
				const split = SplitText.create(el, { type: "lines", mask: "lines" });
				gsap.from(split.lines, {
					yPercent: 110,
					duration: 1.2,
					ease: "expo.out",
					stagger: 0.08,
					scrollTrigger: { trigger: el, start: "top 85%", once: true },
				});
			}

			for (const el of gsap.utils.toArray<HTMLElement>("[data-words]")) {
				const split = SplitText.create(el, { type: "words" });
				gsap.fromTo(
					split.words,
					{ opacity: 0.14 },
					{
						opacity: 1,
						stagger: 0.1,
						ease: "none",
						scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
					},
				);
				// the pills open as their line arrives
				gsap.from(el.querySelectorAll(".pill"), {
					width: 0,
					opacity: 0,
					duration: 1,
					ease: "expo.out",
					stagger: 0.12,
					scrollTrigger: { trigger: el, start: "top 75%", once: true },
				});
			}

			for (const el of gsap.utils.toArray<HTMLElement>("[data-reveal]")) {
				gsap.fromTo(
					el,
					{ clipPath: "inset(18% 14% 18% 14% round 28px)" },
					{
						clipPath: "inset(0% 0% 0% 0% round 10px)",
						ease: "none",
						scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.8 },
					},
				);
			}

			for (const el of gsap.utils.toArray<HTMLElement>("[data-count]")) {
				const to = Number(el.dataset.count);
				const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
				const o = { v: 0 };
				el.textContent = fmt(0);
				gsap.to(o, {
					v: to,
					duration: 2,
					ease: "expo.out",
					onUpdate: () => {
						el.textContent = fmt(o.v);
					},
					scrollTrigger: { trigger: el, start: "top 88%", once: true },
				});
			}

			// the closing wordmark rises letter by letter as the footer arrives
			gsap.from(".footer-letter", {
				yPercent: 100,
				ease: "none",
				stagger: 0.06,
				scrollTrigger: { trigger: ".footer-mark", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
			});
		});
		document.fonts?.ready.then(() => ScrollTrigger.refresh());
		return () => ctx.revert();
	}, []);
	return null;
}
