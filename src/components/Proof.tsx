"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ROUGH = "write a launch post for our new app";
const BETTER =
	"Write a LinkedIn post announcing our new expense app to finance managers at mid-size companies. Lead with the problem it solves, keep it under 120 words, one clear call to action, no hashtags.";

export function Proof() {
	const frame = useRef<HTMLDivElement>(null);
	const inView = useInView(frame, { once: true, amount: 0.5 });
	const [typed, setTyped] = useState(0);

	useEffect(() => {
		if (!inView) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setTyped(BETTER.length);
			return;
		}
		let i = 0;
		const id = window.setInterval(() => {
			i += 3;
			setTyped(Math.min(i, BETTER.length));
			if (i >= BETTER.length) window.clearInterval(id);
		}, 28);
		return () => window.clearInterval(id);
	}, [inView]);

	const done = typed >= BETTER.length;

	return (
		<section className="section proof" id="proof" aria-labelledby="proof-title">
			<div className="grid-lines" aria-hidden="true" />
			<p className="label mono">
				<span>06 / 07 · Proof</span>
				<span>Games, then software</span>
			</p>
			<div className="proof-grid">
				<div>
					<h2 id="proof-title" className="serif h2" data-split>
						We learned product by making games.
					</h2>
					<p className="muted" style={{ marginTop: 24, maxWidth: "40ch" }}>
						A player who is bored for ten seconds closes the game and never comes back. We built games until we stopped
						losing them, then took that habit to business software.
					</p>
					<dl className="figures">
						<div>
							<dt className="mono label-sm">Game downloads, nearly</dt>
							<dd className="serif">
								<span data-count="200000">200,000</span>
							</dd>
						</div>
						<div>
							<dt className="mono label-sm">Publishers worked with</dt>
							<dd className="serif">World top 3</dd>
						</div>
						<div>
							<dt className="mono label-sm">People on Velocity, nearly</dt>
							<dd className="serif">
								<span data-count="10000">10,000</span>
							</dd>
						</div>
						<div>
							<dt className="mono label-sm">Companies using it</dt>
							<dd className="serif">
								<span data-count="32">32</span>+
							</dd>
						</div>
					</dl>
				</div>

				<div className="proof-velocity">
					<p className="mono label-sm" style={{ marginBottom: 16 }}>
						Velocity · our own AI product
					</p>
					<p className="serif proof-velocity-line">
						Better AI output, without switching tools or learning prompt engineering.
					</p>
					<div className="opener" data-reveal>
						<div className="app-frame" ref={frame}>
							<div className="app-bar">
								<i />
								<i />
								<i />
								<span style={{ marginLeft: 8 }}>Velocity</span>
							</div>
							<div className="app-body">
								<div>
									<div className="prompt-label">
										<span>What you typed</span>
									</div>
									<div className="prompt muted">{ROUGH}</div>
								</div>
								<div>
									<div className="prompt-label">
										<span>What Velocity sends</span>
										<span className="tabular">{done ? "Ready" : "Rewriting"}</span>
									</div>
									<div className="prompt prompt-better">
										{BETTER.slice(0, typed)}
										{!done && <span className="caret" aria-hidden="true" />}
									</div>
								</div>
								<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
									<span className="chip">Audience added</span>
									<span className="chip">Length set</span>
									<span className="chip">Format set</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
