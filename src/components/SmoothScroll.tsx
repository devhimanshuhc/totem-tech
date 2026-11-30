"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** Scroll to an in-page anchor through Lenis so the easing matches the wheel. */
export function scrollToId(id: string) {
	const el = document.getElementById(id);
	if (!el) return;
	if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.4 });
	else el.scrollIntoView({ behavior: "smooth" });
}

export function SmoothScroll() {
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
		lenis.on("scroll", ScrollTrigger.update);
		const tick = (t: number) => lenis?.raf(t * 1000);
		gsap.ticker.add(tick);
		gsap.ticker.lagSmoothing(0);

		// in-page links go through Lenis
		const onClick = (e: MouseEvent) => {
			const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
			if (!a) return;
			const id = a.getAttribute("href")?.slice(1);
			if (!id) return;
			e.preventDefault();
			scrollToId(id);
			history.replaceState(null, "", `#${id}`);
		};
		document.addEventListener("click", onClick);

		return () => {
			document.removeEventListener("click", onClick);
			gsap.ticker.remove(tick);
			lenis?.destroy();
			lenis = null;
		};
	}, []);
	return null;
}
