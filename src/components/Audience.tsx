"use client";

import { AnimatePresence, motion } from "motion/react";
import { useAudience } from "@/lib/audience";
import { AUDIENCES, OFFERS } from "@/lib/content";
import { track } from "@/lib/funnel";
import { scrollToId } from "./SmoothScroll";

export function Audience() {
	const { audience, setAudience } = useAudience();

	return (
		<section className="section" id="audience" aria-labelledby="audience-title">
			<div className="wrap">
				<p className="label mono">
					<span>02 / 07 · Who it's for</span>
					<span>Pick one</span>
				</p>
				<h2 id="audience-title" className="serif h2" style={{ maxWidth: "14ch" }} data-split>
					Which one sounds like you?
				</h2>
				<p className="lead muted" style={{ marginTop: 24 }}>
					Pick one. The rest of the page, the calculator included, changes to fit.
				</p>

				<ul className="aud-list">
					{AUDIENCES.map((a) => {
						const open = audience === a.id;
						const offer = OFFERS.find((o) => o.id === a.id);
						return (
							<li key={a.id} className="aud-row">
								<button
									type="button"
									className="aud-btn"
									aria-expanded={open}
									aria-controls={`aud-${a.id}`}
									onClick={() => {
										setAudience(a.id);
										track("audience_pick", a.id);
									}}
								>
									<span className="serif aud-text">{a.pick}</span>
									<span className="aud-mark" aria-hidden="true">
										<svg width="18" height="18" viewBox="0 0 18 18">
											<path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="1.8" />
										</svg>
									</span>
								</button>
								<AnimatePresence initial={false}>
									{open && (
										<motion.div
											id={`aud-${a.id}`}
											className="aud-panel"
											initial={{ height: 0 }}
											animate={{ height: "auto" }}
											exit={{ height: 0 }}
											transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
										>
											<div className="aud-panel-inner">
												<p>{a.problem}</p>
												<div className="aud-answer">
													<span className="serif aud-answer-line">{a.answer}</span>
													<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
														<button
															type="button"
															className="btn btn-solid"
															onClick={() => scrollToId("leak")}
														>
															Measure the leak <span className="arrow" aria-hidden="true">→</span>
														</button>
														<button
															type="button"
															className="btn btn-line"
															onClick={() => {
																track("offer_view", a.id);
																scrollToId(`offer-${a.id}`);
															}}
														>
															See {offer?.name.toLowerCase()}
														</button>
													</div>
												</div>
											</div>
										</motion.div>
									)}
								</AnimatePresence>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
