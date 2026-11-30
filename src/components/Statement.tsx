"use client";

import { Fragment } from "react";

// Small voxel mosaics set inline in the sentence, like photographs in a line of type.
const GLYPHS: Record<string, string[]> = {
	gear: [".#.##.#.", "########", "##.o.###", "########", ".#.##.#."],
	browser: ["oxx#####", "########", "#bbbbb.#", "#...oo.#", "########"],
	drip: ["########", "####o###", "....o...", "....o...", "..oooo.."],
};
const COLOR: Record<string, string> = { "#": "var(--ink-2)", o: "var(--signal)", x: "#5c564d", b: "var(--line)" };

export function Pill({ glyph }: { glyph: keyof typeof GLYPHS }) {
	const rows = GLYPHS[glyph];
	return (
		<span className="pill" aria-hidden="true">
			<span className="pill-grid" style={{ gridTemplateColumns: `repeat(${rows[0].length}, 0.12em)` }}>
				{rows.flatMap((r, y) =>
					[...r].map((ch, x) => <i key={`${x}-${y}`} style={{ background: COLOR[ch] ?? "transparent" }} />),
				)}
			</span>
		</span>
	);
}

const LINES: (string | { pill: keyof typeof GLYPHS })[][] = [
	["We don't build", { pill: "browser" }, "software to look busy."],
	["We build", { pill: "gear" }, "what stops the", { pill: "drip" }, "leak."],
];

export function Statement() {
	return (
		<section className="section statement" aria-labelledby="statement-title">
			<div className="grid-lines" aria-hidden="true" />
			<p className="label mono">
				<span>01 / 07 · Statement</span>
				<span>Three blocks · one business</span>
			</p>
			<h2 id="statement-title" className="serif statement-text" data-words>
				{LINES.map((line, i) => (
					<span key={i} className="statement-line">
						{line.map((part, j) =>
							typeof part === "string" ? (
								<Fragment key={j}>{part} </Fragment>
							) : (
								<Fragment key={j}>
									<Pill glyph={part.pill} />{" "}
								</Fragment>
							),
						)}
					</span>
				))}
			</h2>
			<div className="statement-foot">
				<p className="mono label-sm">
					Where it leaks
					<br />
					Hours, customers, months
				</p>
				<p className="statement-body">
					Most companies lose money in places no report shows: hours of copy and paste, a website that sends
					customers to the competitor, a launch that slips by a quarter. We find those places, then build the
					software that closes them.
				</p>
			</div>
		</section>
	);
}
