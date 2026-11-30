"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { type FormationName, N, rng, shape, totemEyes } from "./formations";
import { COLORS } from "./voxels";

const geo = new RoundedBoxGeometry(0.92, 0.92, 0.92, 2, 0.1);
const eyeGeo = new RoundedBoxGeometry(0.46, 0.46, 0.3, 2, 0.08);

type Props = {
	name: FormationName;
	/** 0 assembled, 1 blown apart. Eased toward every frame. */
	burst?: React.RefObject<number>;
	/** Spin the shape on its own axis (the gear). */
	spin?: boolean;
	scale?: number;
};

/** One voxel shape, drawn as a single instanced mesh. Hovering parents set `burst` to pull it apart. */
export function VoxelShape({ name, burst, spin = false, scale = 1 }: Props) {
	const mesh = useRef<THREE.InstancedMesh>(null);
	const eyes = useRef<THREE.InstancedMesh>(null);
	const f = useMemo(() => shape(name), [name]);
	const eyeSlots = useMemo(() => (name === "totem" ? totemEyes() : []), [name]);
	const dir = useMemo(() => {
		const r = rng(11);
		const d = new Float32Array(N * 3);
		for (let i = 0; i < N; i++) d.set([(r() - 0.5) * 2, (r() - 0.5) * 2, r() * 1.5], i * 3);
		return d;
	}, []);
	const cur = useRef(0);
	const o = useMemo(() => new THREE.Object3D(), []);

	useEffect(() => {
		const m = mesh.current;
		if (!m) return;
		const c = new THREE.Color();
		for (let i = 0; i < N; i++) {
			c.setRGB(f.col[i * 3], f.col[i * 3 + 1], f.col[i * 3 + 2], THREE.SRGBColorSpace);
			m.setColorAt(i, c);
		}
		if (m.instanceColor) m.instanceColor.needsUpdate = true;
	}, [f]);

	useFrame((state, dt) => {
		const m = mesh.current;
		if (!m) return;
		const target = burst?.current ?? 0;
		cur.current += (target - cur.current) * (1 - Math.exp(-dt * (target > cur.current ? 7 : 3)));
		const b = cur.current;
		const t = state.clock.elapsedTime;
		const a = spin ? t * 0.4 : 0;
		const ca = Math.cos(a);
		const sa = Math.sin(a);
		for (let i = 0; i < N; i++) {
			const i3 = i * 3;
			let x = f.pos[i3];
			let y = f.pos[i3 + 1];
			if (spin) [x, y] = [x * ca - y * sa, x * sa + y * ca];
			const k = b * (4 + (i % 7));
			o.position.set(x + dir[i3] * k, y + dir[i3 + 1] * k, f.pos[i3 + 2] + dir[i3 + 2] * k * 1.4);
			o.rotation.set(dir[i3] * b * 3, dir[i3 + 1] * b * 3, 0);
			o.scale.setScalar(f.scale[i] * (1 - b * 0.25));
			o.updateMatrix();
			m.setMatrixAt(i, o.matrix);
		}
		m.instanceMatrix.needsUpdate = true;

		const e = eyes.current;
		if (e) {
			const { x: px, y: py } = state.pointer;
			eyeSlots.forEach((s, n) => {
				o.position.set(s.x + px * 0.2, s.y + py * 0.16, s.z);
				o.rotation.set(0, 0, 0);
				o.scale.setScalar(1 - b);
				o.updateMatrix();
				e.setMatrixAt(n, o.matrix);
			});
			e.instanceMatrix.needsUpdate = true;
		}
	});

	return (
		<group scale={scale}>
			<instancedMesh ref={mesh} args={[geo, undefined, N]} frustumCulled={false}>
				<meshStandardMaterial roughness={0.55} metalness={0.05} />
			</instancedMesh>
			{eyeSlots.length > 0 && (
				<instancedMesh ref={eyes} args={[eyeGeo, undefined, eyeSlots.length]} frustumCulled={false}>
					<meshStandardMaterial color={COLORS.signal} emissive={COLORS.signal} emissiveIntensity={2.4} toneMapped={false} />
				</instancedMesh>
			)}
		</group>
	);
}
