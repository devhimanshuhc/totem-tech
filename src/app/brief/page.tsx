import type { Metadata } from "next";
import "./brief.css";

export const metadata: Metadata = {
	title: "Totem Tech · Brief, funnel and design rationale",
	description: "How I would position and design Totem Tech's website: the brief, the funnel, the flow, and the reasoning behind the design.",
};

const SITE = "https://totem-taupe-iota.vercel.app";

const ICPS = [
	{
		who: "Enterprise operations leader",
		pain: "Their team copies data between tools, chases approvals and rebuilds the same report every Monday. It never shows up on the P&L, so nobody gets round to fixing it.",
		offer: "Custom automations",
		proof: "Hours handed back to the team, errors removed, cost per process",
		calc: "Manual work. The default is 12 people × 8 hours a week at ₹60,000 a month each, which comes to about ₹17.3 lakh a year.",
	},
	{
		who: "Owner of an established, offline-first business",
		pain: "Their customers look at the website before they call. If it looks ten years old, they call the competitor instead.",
		offer: "Authoritative websites and self-driving apps",
		proof: "Enquiries, conversion rate, where visitors drop off",
		calc: "Website. The default is 8,000 visitors a month and ₹8,000 per new customer: one extra customer per 100 visitors is worth about ₹77 lakh a year.",
	},
	{
		who: "Founder with an idea and people waiting for it",
		pain: "They need a team that'll ship v1 in weeks, not quarters, and tell them when a feature isn't worth building.",
		offer: "Product partnership",
		proof: "Time to launch, activation, retention",
		calc: "Slow launch. The default is ₹8 lakh a month of burn × 4 extra months, so about ₹32 lakh spent before anyone pays.",
	},
];

const FUNNEL = [
	{
		stage: "Attention",
		section: "Hero: the frosted glass",
		event: "hero_view",
		why: "I wanted the first thing you do on the site to be physical. You wipe the fog off the glass, and the totem is behind it. That's the whole pitch in about two seconds: Totem clears the fog so you can see where your money goes. Try it.",
	},
	{
		stage: "Self-selection",
		section: "Statement + Who it's for",
		event: "audience_pick",
		why: "You sell to three very different people. An ops head at a 500-person company and a first-time founder don't read the same page the same way. So one click puts a visitor in their lane, and from there the calculator and the form quietly adjust to them.",
	},
	{
		stage: "Consideration",
		section: "Built in three blocks",
		event: "offer_view",
		why: "Each offer is one block of the totem, shown as a small live object, with what we'd build and what we'd measure underneath. I think the measuring is what makes a lab different from an agency, so it's on every block.",
	},
	{
		stage: "Trust",
		section: "A day at the lab, measured · Proof",
		event: "method_view",
		why: "Here I show how you work as a single day: the audit at 07:30, the build at 12:30, the release at 18:40, the numbers at 23:30. Then the only proof I could honestly use: about 200,000 game downloads and Velocity's 10,000 users.",
	},
	{
		stage: "Quantification",
		section: "Your leak has a number",
		event: "calculator_use → calculator_result",
		why: "The calculator turns a vague worry into a rupee figure. With its defaults, 12 people spending 8 hours a week on manual work at ₹60,000 a month each comes to about ₹17.3 lakh a year. Visitors move the sliders to their own numbers. No email gate.",
	},
	{
		stage: "Conversion",
		section: "Book a leak audit",
		event: "audit_click → form_start → form_submit",
		why: "The button says 'book an audit on this number'. Their estimate travels into the form with them. So your first call starts from a figure they worked out and already believe, and you skip ten minutes of discovery.",
	},
];

const FLOWS = [
	{ lane: "Enterprise", steps: ["Hero", "I run an enterprise", "Automations block", "Calculator: manual work", "Audit form, estimate attached"] },
	{ lane: "Established business", steps: ["Hero", "I run an established business", "Websites and apps block", "Calculator: website", "Audit form, estimate attached"] },
	{ lane: "Founder", steps: ["Hero", "I'm a founder", "Product partners block", "Calculator: slow launch", "Audit form, estimate attached"] },
];

const PALETTE = [
	{ name: "Bone", hex: "#EBE7DF", use: "The background. A warm paper tone instead of white, so the page feels considered." },
	{ name: "Ink", hex: "#121110", use: "Type and the dark sections. A near-black with a little warmth in it." },
	{ name: "Signal", hex: "#FF4A1C", use: "The one accent, and it always means the leak: the totem's eyes, the rupee figure, the measurements." },
	{ name: "Line", hex: "#CDC6BA", use: "The thin rules of the grid." },
];

const TESTS = [
	"I screenshotted every section in a headless browser at 1702, 1440, 851 and 390 px and fixed what the shots showed. That caught a hero layout bug, a flood shader that never rendered and a wordmark that ran off the edge of the screen.",
	"A script clicked through the whole funnel: pick a buyer, use the calculator, book the audit. Every event fired and the page threw no errors.",
	"I tested the glass sound with simulated 60 Hz cursor movement. One stroke of the hand plays one recorded stroke, and a resting hand plays nothing.",
	"An agent read the code of recent Awwwards 3D and GSAP winners, so I picked techniques from what those sites actually do, not from guesses.",
	"I checked every fact against your job post. Anything I couldn't back up came out. That included a free audit and a line about repeat clients that I'd written in early on.",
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
					This is my take on Totem Tech's website. Below, I've turned your job post into a brief, drawn the funnel I built the
					page around, and explained why it looks, moves and sounds the way it does. Every screen here is from the live site.
				</p>
				<p className="mono b-links">
					<a href={`${SITE}/`}>Live site →</a>
					<a href={`${SITE}/?funnel`}>Live site with the funnel panel →</a>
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
						{ src: "/brief/hero.webp", cap: "Hero: wipe the fogged glass to find the totem. Sound comes on with a click." },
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
								<dd>Totem Interactive, soon Totem Tech. A software lab in Mumbai that sells services and its own SaaS, Velocity.</dd>
							</div>
							<div>
								<dt className="mono">Problem</dt>
								<dd>
									The current site opens on a game-style "Tap to Start" screen. It's a nice nod to where you started, but an operations
									head or a founder who lands there has no idea what you'd do for them.
								</dd>
							</div>
							<div>
								<dt className="mono">Job of the site</dt>
								<dd>Someone who runs a business should get what Totem fixes in under five seconds. Then they should spot their own problem on the page and book a call.</dd>
							</div>
							<div>
								<dt className="mono">Primary action</dt>
								<dd>
									Book a 30-minute leak audit. If they're not ready for that, they can still work out what the leak costs them, and I
									don't ask for an email first.
								</dd>
							</div>
							<div>
								<dt className="mono">Proof I used</dt>
								<dd>
									Only numbers from your job post: about 200,000 game downloads, work with the world's top three publishers, and
									Velocity at around 10,000 users in 32+ companies. I didn't invent any clients, logos or quotes.
								</dd>
							</div>
							<div>
								<dt className="mono">Tone</dt>
								<dd>
									I took your motto at face value: ruthless speed to results, value that lasts after launch. So the copy is short.
									Numbers do most of the talking.
								</dd>
							</div>
						</dl>
					</div>
				</div>

				<div className="b-grid b-gap">
					<h3 className="serif b-h3">Positioning</h3>
					<div className="b-body">
						<p className="serif b-quote">Software that stops the leak.</p>
						<p>
							"Leak" is your word. The job post says you solve expensive leaks for enterprises, and I think it stretches to everyone
							you sell to. An enterprise loses hours to manual work. An older business loses customers to a dated website. A
							founder loses months to a slow build. Each of them reads the same four words and sees their own problem. And the
							line points straight at the next step, which is putting a number on that leak.
						</p>
					</div>
				</div>
			</section>

			<section className="b-sec b-break">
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
							<p className="mono b-k">What we'd measure</p>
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
					Six stages, nine tracked events. Each stage is one section of the page with one job, and every step sends an event
					to window.dataLayer. Open the site with ?funnel and you can watch them fire in the corner. The bars narrow to show the
					order of the stages. They aren't traffic numbers. There's no real traffic yet.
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
					<p className="mono b-k">Once real traffic comes in, I'd look at these first</p>
					<ul>
						<li>audience_pick ÷ hero_view tells me whether the headline gets people to pick a lane. If it's low, the first screen isn't clear enough.</li>
						<li>calculator_result ÷ calculator_use shows whether people who start the calculator take the number with them. If it's low, the inputs are probably too abstract.</li>
						<li>form_submit ÷ audit_click is the form's own drop-off. If it's high, I'd cut fields. The estimate already gives you context.</li>
						<li>The lane mix tells you which buyer actually shows up, and that decides which block should lead the page.</li>
					</ul>
				</div>
			</section>

			<section className="b-sec">
				<p className="mono b-label">
					<span>04 · Conversion flow</span>
					<span>One path per buyer</span>
				</p>
				<h2 className="serif b-h2">One click, and the page changes for you.</h2>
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
					When someone picks a lane, the calculator switches to that buyer's leak and the form's "You are" field fills itself in.
					Whatever estimate they end up with is attached to the audit request, so the first call opens with their own number.
				</p>
			</section>

			<section className="b-sec b-break">
				<p className="mono b-label">
					<span>05 · Design rationale</span>
					<span>Look, motion, sound</span>
				</p>
				<div className="b-grid">
					<h2 className="serif b-h2">A tactile first screen, then a calm page.</h2>
					<div className="b-body">
						<p>
							<strong>The hero is the pitch.</strong> It's a fogged pane of glass with the voxel totem behind it. You wipe it with
							your cursor, it slowly fogs over again, and if you've turned the sound on you hear a cloth on glass. Clarity is what
							Totem sells, so the first thing I ask a visitor to do is make something clear. The totem is made of voxels on purpose.
							It nods to the game studio you started as, and its three stacked blocks are your three offers.
						</p>
						<p>
							<strong>After that one moment, the page calms down.</strong> It reads more like a well-set document than a showreel:
							a hairline grid, labels in IBM Plex Mono, headings in Instrument Serif, and large numbers. People who run companies
							tend to trust calm. The motion that's left is there to help you read. Lines rise in as you reach them. Words go from
							grey to black. Numbers count up once.
						</p>
						<p>
							<strong>Two sites shaped it, and I changed both.</strong> kate.fm gave me the idea of a tactile first screen you wipe,
							which I rebuilt around your totem. tyshahello.win gave me the editorial grid and the "a day, measured" scroll. I turned
							that into your method, from the morning audit to the overnight measuring.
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
					<h3 className="serif b-h3">How it's built</h3>
					<div className="b-body">
						<ul className="b-list">
							<li>It's a Next.js static export. It deploys anywhere.</li>
							<li>Three.js draws the glass and the voxel objects, and each scene stops rendering once it's off screen.</li>
							<li>GSAP ScrollTrigger and SplitText handle the scroll work, Lenis smooths it, Motion runs the interface transitions and anime.js the preloader.</li>
							<li>I cut the images from 10 MB of PNG down to about 600 KB of WebP, with smaller versions for phones.</li>
							<li>If someone has reduced motion turned on, they see each animation's end state. Sound stays off until they ask for it.</li>
						</ul>
					</div>
				</div>
			</section>

			<section className="b-sec">
				<p className="mono b-label">
					<span>06 · Testing with AI</span>
					<span>Built with Claude Code</span>
				</p>
				<div className="b-grid">
					<h2 className="serif b-h2">I used AI to check the work, too.</h2>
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
					<span>My first week</span>
				</p>
				<ul className="b-list b-next">
					<li>Wire the dataLayer events into your analytics and get a baseline for each of the ratios above.</li>
					<li>Send the audit form to your CRM with the estimate and the buyer's lane attached.</li>
					<li>Swap the Velocity mock for real product screens, and add a case study for each lane as clients agree to it.</li>
					<li>Test two hero lines against each other. Keep the one that gets more people to pick a lane.</li>
				</ul>
			</section>

			<footer className="b-foot mono">
				<span>Totem Tech · concept by Himanshu Chauhan</span>
				<span>himanshu.chauhan07@icloud.com · ansh.life/me</span>
			</footer>
		</main>
	);
}
