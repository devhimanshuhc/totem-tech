import { FACTS } from "@/lib/content";

export function Footer() {
	return (
		<footer className="footer dark">
			<div className="footer-top">
				<p className="serif footer-motto">
					Ruthless speed to results.
					<br />
					<span className="muted">Sustained value beyond the launch.</span>
				</p>
				<nav className="footer-cols mono label-sm" aria-label="Footer">
					<div>
						<p className="muted">Build</p>
						<a className="link" href="#offer-enterprise">
							Automations
						</a>
						<a className="link" href="#offer-business">
							Websites and apps
						</a>
						<a className="link" href="#offer-founder">
							Product partners
						</a>
					</div>
					<div>
						<p className="muted">Totem</p>
						<a className="link" href="#proof">
							Velocity
						</a>
						<a className="link" href="#audit">
							Book a leak audit
						</a>
						<a className="link" href="https://toteminteractive.in/careers">
							Careers
						</a>
						<a className="link" href="/brief">
							Brief, funnel and rationale
						</a>
					</div>
				</nav>
			</div>
			<p className="footer-mark" aria-hidden="true" data-fit>
				{[..."TOTEM"].map((ch, i) => (
					<span key={i} className="wordmark-mask">
						<span className="footer-letter">{ch}</span>
					</span>
				))}
			</p>
			<p className="footer-base mono label-sm">
				<span>Totem Tech, {FACTS.city}. Formerly Totem Interactive.</span>
				<span>Concept site by Himanshu Chauhan for the Design Engineer role.</span>
			</p>
		</footer>
	);
}
