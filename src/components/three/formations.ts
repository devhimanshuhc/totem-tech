// Every shape the voxels can take. Each formation has exactly N slots so any two can be blended
// voxel by voxel; a shape with fewer voxels parks the spare slots inside itself at scale 0.

import { buildTier, COLORS, TIER_H, TIER_W } from "./voxels";

export const N = 640;

export type Formation = {
	pos: Float32Array; // N * 3, voxel units
	col: Float32Array; // N * 3, rgb 0..1
	scale: Float32Array; // N, 0 hides the slot
};

type P = { x: number; y: number; z: number; c: string };

function hex(c: string): [number, number, number] {
	const n = Number.parseInt(c.slice(1), 16);
	return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** Deterministic random so reloads look the same. */
export function rng(seed: number) {
	let s = seed >>> 0;
	return () => {
		s = (s * 1664525 + 1013904223) >>> 0;
		return s / 4294967296;
	};
}

function shuffled(n: number, r: () => number) {
	const a = Array.from({ length: n }, (_, i) => i);
	for (let i = n - 1; i > 0; i--) {
		const j = Math.floor(r() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

function pack(points: P[], seed: number, slots = N, size = 1, keep = 1): Formation {
	const r = rng(seed);
	const pos = new Float32Array(N * 3);
	const col = new Float32Array(N * 3);
	const scale = new Float32Array(N);
	// shuffle so a voxel's slot in one shape is unrelated to its slot in the next: the morph
	// reads as a swarm re-forming, not a grid sliding
	const order = shuffled(points.length, r);
	for (let i = 0; i < slots; i++) {
		const real = i < points.length;
		const p = points[order[real ? i : Math.floor(r() * points.length)]];
		pos.set([p.x, p.y, p.z], i * 3);
		col.set(hex(p.c), i * 3);
		scale[i] = real && r() < keep ? size : 0;
	}
	return { pos, col, scale };
}

/* ── totem: the three carved tiers stacked ── */
function totem(): P[] {
	const out: P[] = [];
	for (let t = 0; t < 3; t++) {
		for (const v of buildTier(t).voxels) {
			out.push({ x: v.x - (TIER_W - 1) / 2, y: v.y + t * TIER_H - 7, z: v.z - 2, c: v.c });
		}
	}
	return out;
}

/** Pupil centres of the totem, in the same voxel units. */
export function totemEyes(): { x: number; y: number; z: number; tier: number }[] {
	const out: { x: number; y: number; z: number; tier: number }[] = [];
	for (let t = 0; t < 3; t++) {
		for (const [ex, ey] of buildTier(t).eyes) {
			out.push({ x: ex - (TIER_W - 1) / 2, y: ey + t * TIER_H - 7, z: 2.05, tier: t });
		}
	}
	return out;
}

/* ── gear: automations ── */
function gear(): P[] {
	const out: P[] = [];
	const R = 7.2;
	const r = 3.2;
	for (let x = -10; x <= 10; x++) {
		for (let y = -10; y <= 10; y++) {
			const d = Math.hypot(x, y);
			const a = Math.atan2(y, x);
			const tooth = Math.cos(a * 8) > 0.35 && d <= R + 2.2 && d > R;
			const ring = d <= R && d >= r;
			const hub = d < 1.6;
			if (!(ring || tooth || hub)) continue;
			for (let z = -1; z <= 0; z++) {
				const c = hub ? COLORS.signal : tooth ? COLORS.bone : (x + y) % 2 === 0 ? COLORS.ink : COLORS.ink2;
				out.push({ x, y, z, c });
			}
		}
	}
	return out;
}

/* ── browser window: websites and apps ── */
function browser(): P[] {
	const out: P[] = [];
	const W = 22;
	const H = 15;
	for (let x = 0; x < W; x++) {
		for (let y = 0; y < H; y++) {
			const X = x - (W - 1) / 2;
			const Y = y - (H - 1) / 2;
			const edge = x === 0 || x === W - 1 || y === 0 || y === H - 1;
			const bar = y >= H - 3;
			let c = COLORS.bone;
			if (edge || bar) c = COLORS.ink;
			if (bar && y === H - 2 && x >= 1 && x <= 3) c = x === 1 ? COLORS.signal : COLORS.ink2;
			if (!edge && !bar) {
				if (y >= 8 && y <= 10 && x >= 2 && x <= 11) c = COLORS.ink2;
				else if (y === 6 && x >= 2 && x <= 5) c = COLORS.signal;
				else if (y >= 1 && y <= 3 && x % 7 >= 2 && x % 7 <= 6 && x < W - 1) c = COLORS.ink2;
			}
			out.push({ x: X, y: Y, z: 0, c });
			if (edge || bar) out.push({ x: X, y: Y, z: -1, c: COLORS.ink });
		}
	}
	return out;
}

/* ── thunderbird: product partners. Pixel art, extruded two deep ── */
const BIRD = [
	"..........S..........",
	".........BBB.........",
	"........BIIIB........",
	".......BISISB........",
	"S......BIIIIB.......S",
	"BB.....BIBBIB.....BB.",
	".BBB...BIIIIB...BBB..",
	"..BBBBBBIIIIBBBBBB...",
	"...BBIIIIIIIIIIIBB...",
	".....BBIIIIIIIBB.....",
	".......BIISIIB.......",
	"........BIIIB........",
	".......BB.B.BB.......",
	"......SB..B..BS......",
];
function bird(): P[] {
	const out: P[] = [];
	const H = BIRD.length;
	BIRD.forEach((row, j) => {
		[...row].forEach((ch, i) => {
			if (ch === ".") return;
			const c = ch === "S" ? COLORS.signal : ch === "B" ? COLORS.bone : COLORS.ink;
			for (let z = -1; z <= 0; z++) out.push({ x: i - (row.length - 1) / 2, y: (H - 1) / 2 - j, z, c });
		});
	});
	return out;
}

/* ── the leak: a pipe across the top with a crack, and a puddle; drop slots animate live ── */
export const LEAK_DROPS = 160;
function leakSolid(): P[] {
	const out: P[] = [];
	for (let x = -9; x <= 9; x++) {
		for (let y = 7; y <= 9; y++) {
			out.push({ x, y, z: 0, c: y === 7 && x === 1 ? COLORS.signal : x % 3 === 0 ? COLORS.ink2 : COLORS.ink });
		}
	}
	for (const x of [-9, 9]) for (let y = 6; y <= 10; y++) out.push({ x, y, z: 1, c: COLORS.bone });
	for (let x = -8; x <= 8; x++) {
		const depth = x === 0 ? 3 : Math.abs(x) < 4 ? 2 : 1;
		for (let z = -2; z <= 2; z++) {
			if (Math.abs(x) + Math.abs(z) * 2 > 9) continue;
			for (let k = 0; k < depth; k++) out.push({ x, y: -9 + k, z, c: COLORS.signal });
		}
	}
	return out;
}
function packLeak(): Formation {
	const f = pack(leakSolid(), 6, N - LEAK_DROPS);
	const [r, g, b] = hex(COLORS.signal);
	for (let i = N - LEAK_DROPS; i < N; i++) {
		f.pos.set([1, 6, 0], i * 3);
		f.col.set([r, g, b], i * 3);
		f.scale[i] = 1;
	}
	return f;
}

/* ── dust: the swarm at rest, spread wide and deep ── */
function dust(): P[] {
	const r = rng(99);
	const out: P[] = [];
	for (let i = 0; i < N; i++) {
		const a = r() * Math.PI * 2;
		const d = 18 + r() * 30;
		out.push({
			x: Math.cos(a) * d * 1.9,
			y: (r() - 0.5) * 44,
			z: -18 - r() * 30,
			c: r() < 0.08 ? COLORS.signal : r() < 0.4 ? COLORS.bone : COLORS.ink2,
		});
	}
	return out;
}

/* ── burst: the totem blown outward, each voxel straight out from its own place ── */
function burst(): P[] {
	const r = rng(7);
	return totem().map((p) => {
		const len = Math.hypot(p.x, p.y, p.z) || 1;
		// out past the edges of the screen and back into the depth, clear of the words
		const k = 2.6 + r() * 2.4;
		return { x: (p.x / len) * 14 * k + Math.sign(p.x || 1) * 12, y: (p.y / len) * 7 * k + p.y, z: -10 - r() * 26, c: p.c };
	});
}

export type FormationName = "totem" | "burst" | "gear" | "browser" | "bird" | "leak" | "dust" | "home";

/** The scroll path in order; `morph` runs 0..PATH.length-1 through it. */
export const PATH: FormationName[] = ["totem", "burst", "gear", "browser", "bird", "leak", "dust", "home"];

export function buildFormations(): Formation[] {
	const t = totem();
	const map: Record<FormationName, Formation> = {
		totem: pack(t, 1),
		burst: pack(burst(), 1), // same seed as the totem: identical slot order, so each voxel flies out from its place
		gear: pack(gear(), 2),
		browser: pack(browser(), 3),
		bird: pack(bird(), 4),
		leak: packLeak(),
		dust: pack(dust(), 5, N, 0.6, 0.5),
		home: pack(t, 1),
	};
	return PATH.map((name) => map[name]);
}

export function counts() {
	return { totem: totem().length, gear: gear().length, browser: browser().length, bird: bird().length, leak: leakSolid().length + LEAK_DROPS };
}

/** One shape on its own, for the stand-alone objects (hero totem, block cards). */
export function shape(name: FormationName): Formation {
	return buildFormations()[PATH.indexOf(name)];
}
