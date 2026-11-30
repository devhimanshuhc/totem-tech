"use client";

import { useEffect, useState } from "react";
import { type FunnelEvent, type FunnelStep, onTrack } from "@/lib/funnel";

const STEPS: { step: FunnelStep; label: string }[] = [
	{ step: "hero_view", label: "Saw the promise" },
	{ step: "audience_pick", label: "Picked who they are" },
	{ step: "offer_view", label: "Read an offer" },
	{ step: "method_view", label: "Saw how we work" },
	{ step: "calculator_use", label: "Used the calculator" },
	{ step: "calculator_result", label: "Took the estimate" },
	{ step: "audit_click", label: "Clicked book an audit" },
	{ step: "form_start", label: "Started the form" },
	{ step: "form_submit", label: "Booked" },
];

/** Live funnel readout, shown only with ?funnel in the URL (for the walkthrough video). */
export function FunnelPanel() {
	const [on, setOn] = useState(false);
	const [hits, setHits] = useState<Record<string, FunnelEvent>>({});

	useEffect(() => {
		setOn(new URLSearchParams(window.location.search).has("funnel"));
		return onTrack((e) => setHits((h) => (h[e.step] ? h : { ...h, [e.step]: e })));
	}, []);

	if (!on) return null;
	const start = hits.hero_view?.at;
	return (
		<aside className="funnel-panel" aria-label="Funnel events">
			<strong>Funnel, this visit</strong>
			<ol>
				{STEPS.map((s) => {
					const hit = hits[s.step];
					return (
						<li key={s.step} data-hit={!!hit}>
							<i />
							<span>
								{s.label}
								{hit?.detail ? ` · ${hit.detail}` : ""}
							</span>
							<span className="tabular">{hit && start ? `${((hit.at - start) / 1000).toFixed(1)}s` : ""}</span>
						</li>
					);
				})}
			</ol>
		</aside>
	);
}
