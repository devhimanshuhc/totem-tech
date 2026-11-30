// Voxel layouts for the three totem tiers. One unit = one voxel.
// Each tier is a 7 x 5 x 5 shell; the face sits on z = 4 (front).

export type Voxel = { x: number; y: number; z: number; c: string };

export const COLORS = {
	ink: "#24221f",
	ink2: "#34312c",
	bone: "#e6e0d5",
	socket: "#0c0b0a",
	signal: "#ff4a1c",
};

export const TIER_W = 7;
export const TIER_H = 5;
export const TIER_D = 5;

type Hole = [number, number];

type Face = {
	holes: Hole[];
	teeth?: Hole[];
	extra?: Voxel[];
	eyes: [number, number][]; // socket centres for the pupils
};

const FACES: Face[] = [
	// Bottom tier: automations. Round eyes, a mouth full of gear teeth.
	{
		holes: [
			[1, 3],
			[5, 3],
			[1, 1],
			[2, 1],
			[3, 1],
			[4, 1],
			[5, 1],
		],
		teeth: [
			[2, 1],
			[4, 1],
		],
		eyes: [
			[1, 3],
			[5, 3],
		],
	},
	// Middle tier: websites and apps. Wide screen eyes, a small mouth.
	{
		holes: [
			[1, 3],
			[2, 3],
			[4, 3],
			[5, 3],
			[2, 1],
			[3, 1],
			[4, 1],
		],
		eyes: [
			[1.5, 3],
			[4.5, 3],
		],
	},
	// Top tier: product partners. Thunderbird with wings and a beak.
	{
		holes: [
			[2, 3],
			[4, 3],
		],
		extra: [
			{ x: 3, y: 2, z: 5, c: COLORS.bone },
			{ x: 3, y: 1, z: 5, c: COLORS.bone },
			{ x: 3, y: 1, z: 6, c: COLORS.signal },
			...wing(-1),
			...wing(1),
		],
		eyes: [
			[2, 3],
			[4, 3],
		],
	},
];

function wing(side: -1 | 1): Voxel[] {
	const out: Voxel[] = [];
	const start = side === -1 ? -1 : TIER_W;
	for (let i = 0; i < 4; i++) {
		const x = start + side * i;
		const rows = i < 2 ? [2, 3, 4] : i === 2 ? [3, 4] : [4];
		for (const y of rows) {
			const tip = i === 3 || (i === 2 && y === 3);
			out.push({ x, y, z: 2, c: tip ? COLORS.signal : y === 4 ? COLORS.bone : COLORS.ink2 });
		}
	}
	return out;
}

export function buildTier(index: number): { voxels: Voxel[]; eyes: [number, number][] } {
	const face = FACES[index];
	const isHole = (x: number, y: number) => face.holes.some(([hx, hy]) => hx === x && hy === y);
	const isTooth = (x: number, y: number) => face.teeth?.some(([hx, hy]) => hx === x && hy === y) ?? false;
	const voxels: Voxel[] = [];

	for (let x = 0; x < TIER_W; x++) {
		for (let y = 0; y < TIER_H; y++) {
			for (let z = 0; z < TIER_D; z++) {
				const shell = x === 0 || x === TIER_W - 1 || y === 0 || y === TIER_H - 1 || z === 0 || z === TIER_D - 1;
				if (!shell) continue;
				const front = z === TIER_D - 1;
				if (front && isHole(x, y)) {
					// carved: a dark socket one step back, or a bone tooth set in
					voxels.push({ x, y, z: z - 1, c: COLORS.socket });
					if (isTooth(x, y)) voxels.push({ x, y, z, c: COLORS.bone });
					continue;
				}
				// a bone band along the base of every tier, ink everywhere else
				const c = y === 0 ? COLORS.bone : (x + y) % 2 === 0 ? COLORS.ink : COLORS.ink2;
				voxels.push({ x, y, z, c });
			}
		}
	}
	if (face.extra) voxels.push(...face.extra);
	return { voxels, eyes: face.eyes };
}
