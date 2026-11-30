"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

/**
 * A voxel-square cursor that trails the pointer and opens over anything you can click,
 * plus a magnetic pull on [data-magnetic] buttons. Mouse and trackpad only.
 */
export function Pointer() {
	const dot = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const el = dot.current;
		if (!fine || !el) return;
		document.documentElement.classList.add("has-pointer");

		const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
		const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
		const onMove = (e: PointerEvent) => {
			xTo(e.clientX);
			yTo(e.clientY);
			const hot = (e.target as HTMLElement).closest("a, button, input, select, textarea, label");
			el.dataset.hot = hot ? "true" : "false";
		};
		window.addEventListener("pointermove", onMove);

		// magnetic buttons: they lean toward the pointer and spring back
		const cleanups: (() => void)[] = [];
		if (!reduced) {
			for (const b of document.querySelectorAll<HTMLElement>("[data-magnetic]")) {
				const bx = gsap.quickTo(b, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
				const by = gsap.quickTo(b, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
				const move = (e: PointerEvent) => {
					const r = b.getBoundingClientRect();
					bx((e.clientX - (r.left + r.width / 2)) * 0.28);
					by((e.clientY - (r.top + r.height / 2)) * 0.36);
				};
				const leave = () => {
					bx(0);
					by(0);
				};
				b.addEventListener("pointermove", move);
				b.addEventListener("pointerleave", leave);
				cleanups.push(() => {
					b.removeEventListener("pointermove", move);
					b.removeEventListener("pointerleave", leave);
				});
			}
		}

		return () => {
			window.removeEventListener("pointermove", onMove);
			for (const c of cleanups) c();
			document.documentElement.classList.remove("has-pointer");
		};
	}, []);

	return <div className="pointer" ref={dot} aria-hidden="true" />;
}
