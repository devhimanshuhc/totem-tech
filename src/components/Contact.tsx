"use client";

import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useRef, useState } from "react";
import { useAudience } from "@/lib/audience";
import { AUDIENCES } from "@/lib/content";
import { track } from "@/lib/funnel";

type Errors = Partial<Record<"name" | "email" | "leak", string>>;

export function Contact() {
	const { audience, setAudience, estimate } = useAudience();
	const [errors, setErrors] = useState<Errors>({});
	const [sent, setSent] = useState<{ name: string; email: string } | null>(null);
	const started = useRef(false);

	const onStart = () => {
		if (started.current) return;
		started.current = true;
		track("form_start", audience ?? "none");
	};

	const onSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		const name = String(data.get("name") ?? "").trim();
		const email = String(data.get("email") ?? "").trim();
		const leak = String(data.get("leak") ?? "").trim();
		const next: Errors = {};
		if (!name) next.name = "Add your name so we know who to reply to.";
		if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "That email doesn't look complete. Check for a missing @ or domain.";
		if (leak.length < 10) next.leak = "A sentence is enough: what takes too long, or where customers drop off.";
		setErrors(next);
		if (Object.keys(next).length) return;
		track("form_submit", audience ?? "none");
		setSent({ name, email });
	};

	return (
		<section className="section audit" id="audit" aria-labelledby="audit-title">
			<div className="grid-lines" aria-hidden="true" />
			<p className="label mono">
				<span>07 / 07 · Audit</span>
				<span>30 minutes</span>
			</p>
			<div className="contact-grid">
				<div className="contact-copy">
					<h2 id="audit-title" className="serif h2" style={{ maxWidth: "10ch" }} data-split>
						Show us where it leaks.
					</h2>
					<p className="lead" style={{ marginTop: 24 }}>
						A 30-minute call with the people who would build the fix. You leave with a written list of what's leaking
						and what each fix would cost.
					</p>
					<p className="muted" style={{ marginTop: 20 }}>
						If a fix isn't worth what it costs, we'll tell you.
					</p>
				</div>

				<AnimatePresence mode="wait" initial={false}>
					{sent ? (
						<motion.div
							key="sent"
							className="contact-form"
							role="status"
							initial={{ opacity: 0, y: 12 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
						>
							<div className="field-full">
								<p className="serif h3">Thanks, {sent.name}.</p>
								<p className="lead" style={{ marginTop: 16 }}>
									We'll reply to {sent.email} with a time for the audit.
								</p>
								<p className="muted" style={{ marginTop: 16, fontSize: "0.9rem" }}>
									Concept build: this form records the funnel event but isn't connected to an inbox yet.
								</p>
							</div>
						</motion.div>
					) : (
						<motion.form
							key="form"
							className="contact-form"
							noValidate
							onSubmit={onSubmit}
							onFocus={onStart}
							exit={{ opacity: 0, y: -12 }}
							transition={{ duration: 0.3 }}
						>
							{estimate && (
								<p className="estimate-note">
									Your estimate is attached: <b>{estimate}</b>
								</p>
							)}
							<div className="field">
								<label htmlFor="f-name">Your name</label>
								<input
									id="f-name"
									name="name"
									autoComplete="name"
									aria-invalid={!!errors.name}
									aria-describedby={errors.name ? "e-name" : undefined}
								/>
								{errors.name && (
									<span id="e-name" className="field-error">
										{errors.name}
									</span>
								)}
							</div>
							<div className="field">
								<label htmlFor="f-email">Work email</label>
								<input
									id="f-email"
									name="email"
									type="email"
									autoComplete="email"
									aria-invalid={!!errors.email}
									aria-describedby={errors.email ? "e-email" : undefined}
								/>
								{errors.email && (
									<span id="e-email" className="field-error">
										{errors.email}
									</span>
								)}
							</div>
							<div className="field field-full">
								<label htmlFor="f-who">You are</label>
								<select
									id="f-who"
									name="who"
									value={audience ?? ""}
									onChange={(e) => setAudience(e.target.value as (typeof AUDIENCES)[number]["id"])}
								>
									<option value="" disabled>
										Pick one
									</option>
									{AUDIENCES.map((a) => (
										<option key={a.id} value={a.id}>
											{a.pick.replace(/^I'm |^I run /, "").replace(/^an? /, "").replace(/^./, (c) => c.toUpperCase())}
										</option>
									))}
								</select>
							</div>
							<div className="field field-full">
								<label htmlFor="f-leak">What's leaking?</label>
								<textarea
									id="f-leak"
									name="leak"
									placeholder="Our ops team re-enters every order from email into the ERP by hand."
									aria-invalid={!!errors.leak}
									aria-describedby={errors.leak ? "e-leak" : undefined}
								/>
								{errors.leak && (
									<span id="e-leak" className="field-error">
										{errors.leak}
									</span>
								)}
							</div>
							<div className="field-full">
								<button type="submit" className="btn btn-solid" data-magnetic>
									Book the leak audit <span className="arrow" aria-hidden="true">→</span>
								</button>
							</div>
						</motion.form>
					)}
				</AnimatePresence>
			</div>
		</section>
	);
}
