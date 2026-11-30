"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/funnel";

export function TotemMark({ size = 22 }: { size?: number }) {
	// three stacked blocks, the top one carrying the signal eyes
	return (
		<svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true">
			<rect x="4" y="15" width="14" height="6" fill="currentColor" />
			<rect x="4" y="8" width="14" height="6" fill="currentColor" />
			<rect x="4" y="1" width="14" height="6" fill="currentColor" />
			<rect x="0" y="1" width="3" height="3" fill="currentColor" />
			<rect x="19" y="1" width="3" height="3" fill="currentColor" />
			<rect x="7" y="3" width="2.5" height="2.5" fill="#ff4a1c" />
			<rect x="12.5" y="3" width="2.5" height="2.5" fill="#ff4a1c" />
		</svg>
	);
}

function useMumbaiTime() {
	const [t, setT] = useState("");
	useEffect(() => {
		const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
		const tick = () => setT(f.format(new Date()));
		tick();
		const id = window.setInterval(tick, 15000);
		return () => window.clearInterval(id);
	}, []);
	return t;
}

/** A thin four-column bar in small caps, drawn in difference mode so it reads on the dark hero and the bone page. */
export function Nav() {
	const time = useMumbaiTime();
	return (
		<header className="bar">
			<div className="bar-inner">
				<a href="#top" className="bar-brand" aria-label="Totem Tech, back to top">
					<span>Totem</span>
					<span>Software lab</span>
				</a>
				<p className="bar-col bar-hide">
					<span>Mumbai, India</span>
					<span>
						<span className="tabular">{time || "--:--"}</span> IST
					</span>
				</p>
				<nav aria-label="Main" className="bar-col bar-links">
					<a className="link" href="#blocks">
						What we build
					</a>
					<a className="link" href="#leak">
						Leak calculator
					</a>
					<a className="link" href="#proof">
						Velocity
					</a>
					<a className="link" href="#method">
						Method
					</a>
				</nav>
				<a href="#audit" className="bar-cta" onClick={() => track("audit_click", "nav")}>
					Book a leak audit
				</a>
			</div>
		</header>
	);
}
