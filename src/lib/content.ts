// Every fact on the page comes from Totem's own job post (Nov 2026).
// Nothing here is a client name, a testimonial or a number Totem did not publish.

export type AudienceId = "enterprise" | "business" | "founder";

export const FACTS = {
	velocityUsers: "~10,000",
	velocityCompanies: "32+",
	gameDownloads: "~200,000",
	city: "Mumbai",
};

export const AUDIENCES: {
	id: AudienceId;
	pick: string;
	problem: string;
	answer: string;
	tier: number;
}[] = [
	{
		id: "enterprise",
		pick: "I run an enterprise",
		problem:
			"Your people copy data between tools, chase approvals and rebuild the same report every Monday. None of it shows up as a line on the P&L, so nobody fixes it.",
		answer: "We automate it.",
		tier: 0,
	},
	{
		id: "business",
		pick: "I run an established business",
		problem:
			"Customers check your website before they call. If it looks ten years old, they call the competitor whose site doesn't.",
		answer: "We rebuild how you look and sell online.",
		tier: 1,
	},
	{
		id: "founder",
		pick: "I'm a founder",
		problem:
			"You have the idea and people waiting for it. You need a team that ships the product, and tells you when a feature isn't worth building.",
		answer: "We become your product team.",
		tier: 2,
	},
];

export const OFFERS: {
	id: AudienceId;
	name: string;
	line: string;
	body: string;
	build: string[];
	measure: string;
}[] = [
	{
		id: "enterprise",
		name: "Automations",
		line: "Software that takes the manual work out of your operations.",
		body: "We sit with the team doing the work, find the steps that cost the most, and replace them with software that connects to the tools you already pay for.",
		build: ["Workflow and data integrations", "AI agents where they beat a rule", "Internal tools your team will actually open", "Dashboards for the numbers that matter"],
		measure: "Hours returned to the team, errors removed, cost per process.",
	},
	{
		id: "business",
		name: "Websites and apps",
		line: "A website that makes an established business look like the leader it is.",
		body: "Positioning, copy, design and build in one pass, without a month spent on the colour palette. Then apps that run the jobs your staff do by phone and paper.",
		build: ["Positioning and copy", "Design and engineering", "Apps that run themselves", "Analytics from day one"],
		measure: "Enquiries, conversion rate, where visitors drop off.",
	},
	{
		id: "founder",
		name: "Product partners",
		line: "From idea to a product people use, with a team that has shipped before.",
		body: "We scope the smallest version worth launching, build it, and stay on after launch to improve the numbers. Velocity, our own AI product, is built the same way.",
		build: ["Scope and product strategy", "Design and full-stack build", "Launch and iteration", "AI features that earn their cost"],
		measure: "Time to launch, activation, retention.",
	},
];

export const STEPS = [
	{
		name: "Audit",
		body: "A short call and a look at how the work runs today. You get a written list of the leaks we found, what each one costs, and what the fix would cost.",
	},
	{
		name: "Build",
		body: "We ship in short cycles you can click through, not a big reveal at the end. You talk to the people building it.",
	},
	{
		name: "Measure",
		body: "We agree on one number before we start and keep reporting it to you after launch, not just on launch day.",
	},
];
