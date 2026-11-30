import type { Metadata } from "next";
import "./brief.css";

export const metadata: Metadata = {
	title: "Totem Tech · Brief, funnel and design rationale",
	description: "How I would position and design Totem Tech's website: the brief, the funnel, the flow, and the reasoning behind the design.",
};

const ICPS = [
	{
		who: "Enterprise operations leader",
		pain: "People copy data between tools, chase approvals and rebuild the same reports by hand. It never shows up as a line on the P&L, so nobody fixes it.",
		offer: "Custom automations",
		proof: "Hours returned, errors removed, cost per process",
		calc: "Manual work: people × hours × hourly cost",
	},
	{
		who: "Owner of an established, offline-first business",
		pain: "Customers check the website before they call. An old site sends them to a competitor whose site looks current.",
		offer: "Authoritative websites and self-driving apps",
		proof: "Enquiries, conversion rate, where visitors drop off",
		calc: "Website: visitors × value of one more customer per 100",
	},
	{
		who: "Founder with an idea and a waiting market",
		pain: "Needs a team that ships the product and says no to features that aren't worth building.",
		offer: "Product partnership",
		proof: "Time to launch, activation, retention",
		calc: "Slow launch: monthly burn × months of delay",
	},
];

const FUNNEL = [
	{ stage: "Attention", section: "Hero: the frosted glass", event: "hero_view", why: "Name the pain in four words and make the first interaction physical. Wiping the fog to find the totem is the pitch acted out: Totem clears the fog so you can see where money leaks." },
	{ stage: "Self-selection", section: "Statement + Who it's for", event: "audience_pick", why: "Three buyers, three different pains. One click puts the visitor in a lane, and the rest of the page (calculator mode, form) adapts to that lane." },
	{ stage: "Consideration", section: "Built in three blocks", event: "offer_view", why: "Each offer is a block of the totem, shown as a live object, with what we build and what we measure. Measuring is the promise that separates a lab from an agency." },
	{ stage: "Trust", section: "A day at the lab, measured · Proof", event: "method_view", why: "Show the method (audit, build, ship, measure) as one working day, then the only proof we may claim: the game history and Velocity's users." },
	{ stage: "Quantification", section: "Your leak has a number", event: "calculator_use → calculator_result", why: "Turn a vague pain into a rupee figure the visitor typed themselves. No email gate; the number is theirs before we ask for anything." },
	{ stage: "Conversion", section: "Book a leak audit", event: "audit_click → form_start → form_submit", why: "The call to action is 'book an audit on this number', not 'contact us'. The estimate travels into the form, so the first call starts from the visitor's own figure." },
];

const FLOWS = [
	{ lane: "Enterprise", steps: ["Hero", "I run an enterprise", "Automations block", "Calculator: manual work", "Audit form, estimate attached"] },
	{ lane: "Established business", steps: ["Hero", "I run an established business", "Websites and apps block", "Calculator: website", "Audit form, estimate attached"] },
	{ lane: "Founder", steps: ["Hero", "I'm a founder", "Product partners block", "Calculator: slow launch", "Audit form, estimate attached"] },
];

const PALETTE = [
	{ name: "Bone", hex: "#EBE7DF", use: "Ground. Warm paper, not white: reads as considered, not template." },
	{ name: "Ink", hex: "#121110", use: "Type and the dark bands. Near-black with warmth." },
	{ name: "Signal", hex: "#FF4A1C", use: "One accent: the leak. Eyes of the totem, the rupee figure, measurements." },
	{ name: "Line", hex: "#CDC6BA", use: "Hairlines of the editorial grid." },
];

const TESTS = [
	"Every section shot in a headless browser at 1702, 1440, 851 and 390 px; fixes made from what the screenshots showed (a grid collision in the hero, a flood shader that never rendered, a wordmark wider than the screen).",
	"The whole funnel clicked through in a script: pick an audience, use the calculator, book the audit. Every event fired; no page errors.",
	"The glass sound's stroke logic tested with simulated 60 Hz pointer input: one hand stroke plays one recorded stroke, a resting hand plays none.",
	"Research on Awwwards 3D and GSAP winners done by an agent that read the sites' own bundles, so techniques were chosen from evidence, not guesswork.",
	"Every fact on the page traced to Totem's own job post. Anything I could not back (a free audit, client results) was removed.",
];

export default function Brief() {
	return (
		<main className="brief">
			<header className="b-cover">
				<p className="mono b-label">
					<span>Open canvas assignment · Design Engineer</span>
					<span>Himanshu Chauhan · Nov 2026</span>
				</p>
				<h1 className="serif b-title">
					Totem Tech,
					<br />
					positioned and designed.
				</h1>
				<p className="b-lead">
					The job post turned into a brief, the funnel and conversion flow behind the site, and the reasoning for how it
					looks, moves and sounds.
				</p>
				<p className="mono b-links">
					<a href="https://totem-taupe-iota.vercel.app/">Live site →</a>
					<a href="https://totem-taupe-iota.vercel.app/?funnel">Live site with the funnel panel →</a>
					<a href="https://github.com/himanshu-dev-codes/totem-tech">Code →</a>
				</p>
			</header>

			<section className="b-sec">
				<p className="mono b-label">
					<span>00 · The site</span>
					<span>Screens from the live build</span>
				</p>
				<div className="b-shots">
					{[
						{ src: "/brief/hero.webp", cap: "Hero: wipe the fogged glass to find the totem. Sound on click." },
						{ src: "/brief/leak.webp", cap: "Your leak has a number: the calculator, no email needed." },
						{ src: "/brief/blocks.webp", cap: "Built in three blocks: one live voxel object per offer." },
						{ src: "/brief/day.webp", cap: "A day at the lab, measured: the method as one working day." },
					].map((s) => (
						<figure key={s.src} className="b-shot">
							<img src={s.src} alt={s.cap} width={1440} height={900} loading="lazy" />
							<figcaption className="mono b-k">{s.cap}</figcaption>
						</figure>
					))}
				</div>
			</section>

			<section className="b-sec b-break">
				<p className="mono b-label">
					<span>01 · The brief</span>
					<span>From the job post</span>
				</p>
				<div className="b-grid">
					<h2 className="serif b-h2">What Totem sells, and to whom.</h2>
					<div className="b-body">
						<dl className="b-facts">
							<div>
								<dt className="mono">Client</dt>
								<dd>Totem Interactive, becoming Totem Tech. A Mumbai software lab with two segments: service, and SaaS (Velocity).</dd>
							</div>
							<div>
								<dt className="mono">Problem</dt>
								<dd>
									The current site opens on a game-style "Tap to Start" screen. It speaks to the studio's past (games) and says nothing
									to the buyers Totem now wants.
								</dd>
							</div>
							<div>
								<dt className="mono">Job of the site</dt>
								<dd>Make a business leader understand in seconds what Totem fixes, see themselves in it, and book a call.</dd>
							</div>
							<div>
								<dt className="mono">Primary action</dt>
								<dd>Book a 30-minute leak audit. Secondary: get a rupee estimate of the leak, no email needed.</dd>
							</div>
							<div>
								<dt className="mono">Proof we may use</dt>
								<dd>
									~200,000 game downloads; worked with the world's top three publishers; Velocity at ~10,000 users across 32+ companies.
									No invented clients, logos or testimonials.
								</dd>
							</div>
							<div>
								<dt className="mono">Tone</dt>
								<dd>Their motto, taken literally: ruthless speed to results, sustained value beyond launch. Plain words, numbers over adjectives.</dd>
							</div>
						</dl>
					</div>
				</div>

				<div className="b-grid b-gap">
					<h3 className="serif b-h3">Positioning</h3>
					<div className="b-body">
						<p className="serif b-quote">Software that stops the leak.</p>
						<p>
							"Leak" is the job post's own word ("we solve expensive leaks for enterprises"). It joins the three offers into one
							idea: every buyer is losing money somewhere software could stop it. Enterprises leak hours, established businesses leak
							customers, founders leak months. One line, three readings, and it ends in a call to measure the leak.
						</p>
					</div>
				</div>
			</section>

			<section className="b-sec">
				<p className="mono b-label">
					<span>02 · Ideal customers</span>
					<span>Three lanes</span>
				</p>
				<div className="b-icps">
					{ICPS.map((x) => (
						<article key={x.who} className="b-icp">
							<h3 className="serif b-h3">{x.who}</h3>
							<p className="mono b-k">Pain</p>
							<p>{x.pain}</p>
							<p className="mono b-k">Offer</p>
							<p>{x.offer}</p>
							<p className="mono b-k">What we measure</p>
							<p>{x.proof}</p>
							<p className="mono b-k">Their leak, as a number</p>
							<p>{x.calc}</p>
						</article>
					))}
				</div>
			</section>

			<section className="b-sec b-break">
				<p className="mono b-label">
					<span>03 · The funnel</span>
					<span>Six stages, nine tracked events</span>
				</p>
				<h2 className="serif b-h2">From a fogged window to a booked audit.</h2>
				<p className="b-note">
					Each stage is a section of the page with one job. Every arrow is a tracked event sent to the analytics layer
					(window.dataLayer); open the site with ?funnel to watch them fire live. Bar width shows the order of the stages, not
					measured traffic: there is no real traffic yet.
				</p>
				<ol className="b-funnel">
					{FUNNEL.map((f, i) => (
						<li key={f.stage} style={{ "--w": `${100 - i * 11}%` } as React.CSSProperties}>
							<div className="b-bar">
								<span className="mono">{String(i + 1).padStart(2, "0")}</span>
								<strong className="serif">{f.stage}</strong>
								<span className="mono b-ev">{f.event}</span>
							</div>
							<div className="b-why">
								<p className="mono b-k">{f.section}</p>
								<p>{f.why}</p>
							</div>
						</li>
					))}
				</ol>
				<div className="b-watch">
					<p className="mono b-k">What I would watch once traffic arrives</p>
					<ul>
						<li>audience_pick ÷ hero_view: does the headline make people sort themselves? If low, the first screen is unclear.</li>
						<li>calculator_result ÷ calculator_use: do people who start the calculator take the number? If low, the inputs are too abstract.</li>
						<li>form_submit ÷ audit_click: the form's own drop-off. If high, cut fields; the estimate already carries context.</li>
						<li>Lane mix (enterprise / business / founder): which buyer actually arrives, to decide which block leads the page.</li>
					</ul>
				</div>
			</section>

			<section className="b-sec">
				<p className="mono b-label">
					<span>04 · Conversion flow</span>
					<span>One path per buyer</span>
				</p>
				<h2 className="serif b-h2">The page re-routes itself after one click.</h2>
				<div className="b-flows">
					{FLOWS.map((f) => (
						<div key={f.lane} className="b-flow">
							<p className="mono b-k">{f.lane}</p>
							<ol>
								{f.steps.map((s) => (
									<li key={s}>{s}</li>
								))}
							</ol>
						</div>
					))}
				</div>
				<p className="b-note">
					Picking a lane sets the calculator to that buyer's leak and pre-fills the form's "You are" field. The rupee estimate the
					visitor arrives at is attached to the audit request, so Totem's first call opens with the client's own number.
				</p>
			</section>

			<section className="b-sec b-break">
				<p className="mono b-label">
					<span>05 · Design rationale</span>
					<span>Look, motion, sound</span>
				</p>
				<div className="b-grid">
					<h2 className="serif b-h2">A tactile first screen, a calm editorial page.</h2>
					<div className="b-body">
						<p>
							<strong>The hero is the pitch.</strong> A fogged pane of glass with the voxel totem behind it. You wipe the condensation
							with your cursor and it slowly fogs back, with the sound of a cloth on glass. Clarity is what Totem sells, so the first
							thing a visitor does is make something clear. The totem is built from voxels: a nod to the game studio, and a literal
							totem of three stacked blocks for the three offers.
						</p>
						<p>
							<strong>The page is quiet.</strong> After one physical moment, the rest reads like an editorial document: hairline grid,
							small mono labels, a light serif, big measured numbers. Enterprise buyers trust calm; the motion stays in service of
							reading (lines rise, words light up as you read, numbers count) rather than performing.
						</p>
						<p>
							<strong>References, and what I changed.</strong> kate.fm for the tactile hero (a fogged pane you wipe), rebuilt with
							Totem's own object and meaning. tyshahello.win for the editorial grid and the "a day, measured" scroll, re-written as
							Totem's method: audit at dawn, build at noon, ship at dusk, measure at night.
						</p>
					</div>
				</div>

				<div className="b-swatches">
					{PALETTE.map((p) => (
						<div key={p.name} className="b-swatch">
							<i style={{ background: p.hex }} />
							<p className="mono b-k">
								{p.name} · {p.hex}
							</p>
							<p>{p.use}</p>
						</div>
					))}
				</div>

				<div className="b-type">
					<div>
						<p className="mono b-k">Display · Instrument Serif</p>
						<p className="serif b-spec">Software that stops the leak.</p>
					</div>
					<div>
						<p className="mono b-k">Wordmark · Archivo Expanded 900</p>
						<p className="b-wordmark">TOTEM</p>
					</div>
					<div>
						<p className="mono b-k">Labels · IBM Plex Mono</p>
						<p className="mono b-spec-mono">03 / 07 · MEASURED</p>
					</div>
					<div>
						<p className="mono b-k">Body · Instrument Sans</p>
						<p>We sit in on one process and trace it end to end, until we can put a number on the leak.</p>
					</div>
				</div>

				<div className="b-grid b-gap">
					<h3 className="serif b-h3">Built to ship</h3>
					<div className="b-body">
						<ul className="b-list">
							<li>Next.js static export, so it deploys anywhere and loads as plain files.</li>
							<li>Three.js for the glass and the voxel objects; each WebGL scene stops drawing when it leaves the screen.</li>
							<li>GSAP ScrollTrigger and SplitText, Lenis for smooth scroll, Motion for interface transitions, anime.js for the preloader.</li>
							<li>Images converted from 10 MB of PNG to about 600 KB of WebP, with smaller files for phones.</li>
							<li>Reduced-motion users get the finished state of every animation; the sound is off until the visitor asks for it.</li>
						</ul>
					</div>
				</div>
			</section>

			<section className="b-sec">
				<p className="mono b-label">
					<span>06 · AI, used to test</span>
					<span>Built with Claude Code</span>
				</p>
				<div className="b-grid">
					<h2 className="serif b-h2">Shipped fast, checked in a real browser.</h2>
					<div className="b-body">
						<ul className="b-list">
							{TESTS.map((t) => (
								<li key={t}>{t}</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<section className="b-sec">
				<p className="mono b-label">
					<span>07 · Next, with real access</span>
					<span>What I would do in week one</span>
				</p>
				<ul className="b-list b-next">
					<li>Connect the dataLayer events to Totem's analytics and set a baseline for each funnel ratio above.</li>
					<li>Send the audit form to the CRM with the estimate and lane attached.</li>
					<li>Replace the Velocity mock with real product screens, and add one case study per lane as clients agree.</li>
					<li>Test two hero lines against each other on audience_pick rate.</li>
				</ul>
			</section>

			<footer className="b-foot mono">
				<span>Totem Tech · concept by Himanshu Chauhan</span>
				<span>himanshu.chauhan07@icloud.com · ansh.life/me</span>
			</footer>
		</main>
	);
}
