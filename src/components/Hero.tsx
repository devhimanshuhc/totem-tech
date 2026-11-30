"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { glassSound } from "@/lib/glass-sound";
import { FACTS } from "@/lib/content";
import { track } from "@/lib/funnel";
import { READY_EVENT } from "./Preloader";

const FrostGlass = dynamic(() => import("./three/FrostGlass"), { ssr: false });

gsap.registerPlugin(ScrollTrigger, SplitText);

function SoundToggle() {
	const [on, setOn] = useState(false);
	useEffect(() => glassSound?.subscribe(setOn), []);
	return (
		<button type="button" className="sound-toggle mono" aria-pressed={on} onClick={() => glassSound?.toggle()}>
			<span className="sound-bars" aria-hidden="true">
				<i />
				<i />
				<i />
				<i />
			</span>
			Sound {on ? "on" : "off"}
		</button>
	);
}

export function Hero() {
	const scope = useRef<HTMLElement>(null);

	useEffect(() => {
		track("hero_view", undefined, { once: true });
		const root = scope.current;
		if (!root) return;
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const ctx = gsap.context(() => {
			if (reduced) return;
			const split = SplitText.create(".hero-title", { type: "lines", mask: "lines" });
			gsap.set(split.lines, { yPercent: 110 });
			gsap.set(".hero-fade", { opacity: 0 });
			gsap.set(".wordmark-letter", { yPercent: 105 });

			const play = () => {
				gsap
					.timeline({ defaults: { ease: "expo.out" } })
					.to(".wordmark-letter", { yPercent: 0, duration: 1.6, stagger: 0.07 }, 0)
					.to(split.lines, { yPercent: 0, duration: 1.3, stagger: 0.1 }, 0.35)
					.to(".hero-fade", { opacity: 1, duration: 1.2, stagger: 0.06 }, 0.7);
			};
			if (document.documentElement.dataset.ready === "true") play();
			else window.addEventListener(READY_EVENT, play, { once: true });

			// leaving the hero: the pane closes into a framed window and the wordmark sinks
			gsap
				.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } })
				.to(".hero-gl", { clipPath: "inset(6% 4% 18% 4% round 18px)", ease: "none" }, 0)
				.to(".hero-wordmark", { yPercent: 40, ease: "none" }, 0)
				.to(".hero-top", { yPercent: -30, opacity: 0, ease: "none" }, 0);
		}, root);
		return () => ctx.revert();
	}, []);

	return (
		<section className="hero" id="top" ref={scope} aria-labelledby="hero-title">
			<div className="hero-gl" aria-hidden="true">
				<FrostGlass />
			</div>

			<div className="hero-top">
				<h1 id="hero-title" className="serif hero-title">
					Software that
					<br />
					stops the leak.
				</h1>
				<div className="hero-side hero-fade">
					<p>
						Totem is a software lab in {FACTS.city}. We build automations for enterprises, websites and apps for
						established businesses, and products with founders.
					</p>
					<p className="hero-links">
						<a className="link" href="#leak">
							Find your leak
						</a>
						<a className="link" href="#audit" onClick={() => track("audit_click", "hero")}>
							Book a leak audit
						</a>
					</p>
				</div>
			</div>

			<div className="hero-labels mono hero-fade">
				<span>Wipe the glass · click for sound</span>
				<span>
					{FACTS.velocityUsers} people on Velocity · {FACTS.gameDownloads} game downloads
				</span>
				<SoundToggle />
			</div>

			<p className="hero-wordmark" aria-hidden="true" data-fit>
				{[..."TOTEM"].map((ch, i) => (
					<span key={i} className="wordmark-mask">
						<span className="wordmark-letter">{ch}</span>
					</span>
				))}
			</p>
		</section>
	);
}
