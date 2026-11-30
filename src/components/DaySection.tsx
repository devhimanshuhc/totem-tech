"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/funnel";

gsap.registerPlugin(ScrollTrigger);

// One working day at the lab, as the scroll moves the light across the same desk by the lake.
// The four steps are the method we promise every client: audit, build, ship, measure.
const STOPS = [
	{
		img: "morning",
		alt: "A desk by a long window over a lake at sunrise, the sky pink above the hills",
		time: "07:30",
		part: "Morning · Audit",
		line: "We sit in on one process and trace it end to end, until we can put a number on the leak.",
		reading: "Leaks found · written down",
	},
	{
		img: "noon",
		alt: "The same desk at midday, sunlight on the floor and a blue sky over the lake",
		time: "12:30",
		part: "Noon · Build",
		line: "We build the fix in small pieces you can click through the same day.",
		reading: "Preview · every afternoon",
	},
	{
		img: "dusk",
		alt: "The same desk at dusk, the lamp on and the lake turning violet",
		time: "18:40",
		part: "Dusk · Ship",
		line: "It goes live while your team is still at work, not at the end of the quarter.",
		reading: "Release · same day",
	},
	{
		img: "night",
		alt: "The same desk at night, the lamp lit and the moon over the dark lake",
		time: "23:30",
		part: "Night · Measure",
		line: "The number we agreed on keeps getting tracked after everyone logs off.",
		reading: "Report · ready by morning",
	},
];

const EASE = [0.16, 1, 0.3, 1] as const;
const smooth = (a: number, b: number, x: number) => {
	const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
	return t * t * (3 - 2 * t);
};

export function DaySection() {
	const scope = useRef<HTMLElement>(null);
	const stack = useRef<HTMLDivElement>(null);
	const rail = useRef<HTMLDivElement>(null);
	const [stop, setStop] = useState(0);

	useEffect(() => {
		const imgs = stack.current ? Array.from(stack.current.querySelectorAll<HTMLElement>(".day-img")) : [];
		const st = ScrollTrigger.create({
			trigger: scope.current,
			start: "top top",
			end: "bottom bottom",
			scrub: 0.6,
			onEnter: () => track("method_view", undefined, { once: true }),
			onUpdate: (self) => {
				const x = self.progress * 3;
				// each hour fades in over the one before and then holds, so every stop rests for a moment
				imgs.forEach((img, k) => {
					if (k > 0) img.style.opacity = String(smooth(k - 0.62, k - 0.22, x));
				});
				// a slow push in across the whole day
				if (stack.current) stack.current.style.transform = `scale(${1.08 - self.progress * 0.08})`;
				setStop(Math.min(3, Math.max(0, Math.round(x - 0.1))));
				if (rail.current) rail.current.style.transform = `scaleY(${self.progress})`;
			},
		});
		return () => st.kill();
	}, []);

	const s = STOPS[stop];

	return (
		<>
			<div className="day-band" aria-hidden="true">
				<div className="day-band-track serif">
					{Array.from({ length: 6 }, (_, i) => (
						<span key={i}>
							A day at the lab <em className="day-band-dim">07:30 → 23:30</em>
						</span>
					))}
				</div>
			</div>
			<section className="day" id="method" ref={scope} aria-labelledby="day-title">
				<div className="day-sticky">
					<div className="day-stack" ref={stack}>
						{STOPS.map((x, k) => (
							<picture key={x.img}>
								<source media="(max-width: 900px)" srcSet={`/images/day-${x.img}-900.webp`} />
								<img
									className="day-img"
									src={`/images/day-${x.img}.webp`}
									alt={x.alt}
									width={1732}
									height={908}
									loading="lazy"
									decoding="async"
									style={{ opacity: k === 0 ? 1 : 0 }}
								/>
							</picture>
						))}
					</div>
					<div className="day-shade" aria-hidden="true" />

					<div className="day-top">
						<p className="mono label-sm">05 / 07 · Method</p>
						<h2 id="day-title" className="serif day-title">
							A day at the lab,
							<br />
							measured.
						</h2>
					</div>

					<div className="day-bottom">
						<div className="day-time-wrap" aria-live="polite">
							<AnimatePresence mode="popLayout" initial={false}>
								<motion.p
									key={s.time}
									className="serif day-time tabular"
									initial={{ y: "100%", opacity: 0 }}
									animate={{ y: "0%", opacity: 1 }}
									exit={{ y: "-100%", opacity: 0 }}
									transition={{ duration: 0.9, ease: EASE }}
								>
									{s.time}
								</motion.p>
							</AnimatePresence>
						</div>
						<AnimatePresence mode="wait" initial={false}>
							<motion.div
								key={s.part}
								className="day-copy"
								initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
								transition={{ duration: 0.6, ease: EASE }}
							>
								<p className="mono label-sm">{s.part}</p>
								<p className="day-line">{s.line}</p>
								<p className="mono label-sm day-reading">{s.reading}</p>
							</motion.div>
						</AnimatePresence>
					</div>

					<div className="day-rail mono label-sm" aria-hidden="true">
						<div className="day-rail-line">
							<div className="day-rail-fill" ref={rail} />
						</div>
						<ol>
							{STOPS.map((x, i) => (
								<li key={x.time} data-on={i <= stop}>
									<span>{x.time}</span>
									<span className="day-rail-step">{x.part.split(" · ")[1]}</span>
								</li>
							))}
						</ol>
					</div>
				</div>
			</section>
		</>
	);
}
