"use client";

import { animate, useMotionValue, useMotionValueEvent } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAudience } from "@/lib/audience";
import type { AudienceId } from "@/lib/content";
import { track } from "@/lib/funnel";
import { scrollToId } from "./SmoothScroll";

type Field = {
	key: string;
	label: string;
	min: number;
	max: number;
	step: number;
	value: number;
	format: (n: number) => string;
};

type Mode = {
	tab: string;
	fields: Field[];
	compute: (v: Record<string, number>) => number;
	explain: string;
	result: string;
};

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export function formatLakh(n: number) {
	if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} cr`;
	if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
	return inr(n);
}

const MODES: Record<AudienceId, Mode> = {
	enterprise: {
		tab: "Manual work",
		fields: [
			{ key: "people", label: "People doing work software should do", min: 1, max: 200, step: 1, value: 12, format: (n) => `${n}` },
			{ key: "hours", label: "Hours a week, each", min: 1, max: 30, step: 1, value: 8, format: (n) => `${n}h` },
			{ key: "cost", label: "Monthly cost per person", min: 20000, max: 200000, step: 5000, value: 60000, format: formatLakh },
		],
		// 173 working hours in a month
		compute: (v) => v.people * v.hours * 52 * (v.cost / 173),
		explain: "Hours a week × 52 weeks × what an hour of that person costs you.",
		result: "a year spent on manual work",
	},
	business: {
		tab: "Website",
		fields: [
			{ key: "visitors", label: "Visitors a month", min: 500, max: 100000, step: 500, value: 8000, format: (n) => n.toLocaleString("en-IN") },
			{ key: "value", label: "What one new customer is worth", min: 1000, max: 500000, step: 1000, value: 8000, format: formatLakh },
		],
		compute: (v) => v.visitors * 12 * 0.01 * v.value,
		explain: "What it's worth if one more visitor in every hundred becomes a customer.",
		result: "a year, for every extra 1% that convert",
	},
	founder: {
		tab: "Slow launch",
		fields: [
			{ key: "burn", label: "Monthly burn", min: 200000, max: 5000000, step: 100000, value: 800000, format: formatLakh },
			{ key: "months", label: "Months a slow build adds", min: 1, max: 12, step: 1, value: 4, format: (n) => `${n} mo` },
		],
		compute: (v) => v.burn * v.months,
		explain: "Monthly burn × the months you wait for a product you could have launched.",
		result: "spent before anyone pays you",
	},
};

const ORDER: AudienceId[] = ["enterprise", "business", "founder"];

export function LeakCalculator() {
	const { audience, setEstimate } = useAudience();
	const [mode, setMode] = useState<AudienceId>("enterprise");
	const [values, setValues] = useState<Record<AudienceId, Record<string, number>>>(() => {
		const out = {} as Record<AudienceId, Record<string, number>>;
		for (const id of ORDER) out[id] = Object.fromEntries(MODES[id].fields.map((f) => [f.key, f.value]));
		return out;
	});

	useEffect(() => {
		if (audience) setMode(audience);
	}, [audience]);

	const m = MODES[mode];
	const total = useMemo(() => m.compute(values[mode]), [m, values, mode]);

	const shown = useMotionValue(total);
	const [text, setText] = useState(formatLakh(total));
	useMotionValueEvent(shown, "change", (v) => setText(formatLakh(v)));
	useEffect(() => {
		const c = animate(shown, total, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });
		return () => c.stop();
	}, [total, shown]);

	const used = useRef(new Set<string>());
	const change = (key: string, n: number) => {
		setValues((prev) => ({ ...prev, [mode]: { ...prev[mode], [key]: n } }));
		if (!used.current.has(mode)) {
			used.current.add(mode);
			track("calculator_use", mode);
		}
	};

	return (
		<section className="section leak" id="leak" aria-labelledby="leak-title">
			<div className="grid-lines" aria-hidden="true" />
			<p className="label mono">
				<span>03 / 07 · Measured</span>
				<span>No email needed</span>
			</p>
			<div className="leak-grid">
				<div className="leak-intro">
					<h2 id="leak-title" className="serif h2" data-split>
						Your leak has a number.
					</h2>
					<p className="muted" style={{ marginTop: 24, maxWidth: "36ch" }}>
						Move the numbers to match your business. {m.explain}
					</p>
					<div className="calc-tabs" role="group" aria-label="What to measure">
						{ORDER.map((id) => (
							<button key={id} type="button" className="calc-tab mono" aria-pressed={mode === id} onClick={() => setMode(id)}>
								{MODES[id].tab}
							</button>
						))}
					</div>
				</div>

				<div className="measures">
					{m.fields.map((f) => {
						const v = values[mode][f.key];
						const pct = ((v - f.min) / (f.max - f.min)) * 100;
						const id = `calc-${mode}-${f.key}`;
						return (
							<div className="measure" key={id}>
								<output htmlFor={id} className="serif measure-value tabular">
									{f.format(v)}
								</output>
								<div className="measure-input">
									<label htmlFor={id} className="mono label-sm">
										{f.label}
									</label>
									<input
										id={id}
										type="range"
										min={f.min}
										max={f.max}
										step={f.step}
										value={v}
										style={{ "--fill": `${pct}%` } as React.CSSProperties}
										onChange={(e) => change(f.key, Number(e.target.value))}
									/>
								</div>
							</div>
						);
					})}
					<div className="measure measure-total" aria-live="polite">
						<p className="serif measure-big tabular">{text}</p>
						<div className="measure-input">
							<p className="mono label-sm">{m.result}</p>
							<button
								type="button"
								className="link leak-cta"
								onClick={() => {
									const line = `${formatLakh(total)} ${m.result} (${m.tab.toLowerCase()})`;
									setEstimate(line);
									track("calculator_result", line);
									track("audit_click", "calculator");
									scrollToId("audit");
								}}
							>
								Book an audit on this number →
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
