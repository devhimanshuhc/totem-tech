"use client";

import { useFBO } from "@react-three/drei";
import { Canvas, createPortal, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { glassSound } from "@/lib/glass-sound";
import { VoxelShape } from "./VoxelShape";

/*
 * The hero: a fogged pane of glass with the totem standing behind it in a dark room.
 * The scene renders to a texture; a full-screen shader shows it blurred and frosted, except
 * where your pointer has wiped the condensation away. The fog grows back over a few seconds,
 * and water runs down from the wiped patches.
 */

const vertex = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tMask;
uniform vec2 uRes;
uniform float uTime;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

// a blurred read of the scene: two rings of taps, rotated per pixel to hide the pattern
vec3 frosted(vec2 uv) {
	vec3 acc = vec3(0.0);
	float r = 34.0 / uRes.y;
	float a0 = hash(uv * uRes) * 6.2831;
	vec2 ar = vec2(uRes.y / uRes.x, 1.0);
	// three rings of eight taps, golden-angle spaced, weighted toward the centre
	float wsum = 0.0;
	for (int i = 0; i < 24; i++) {
		float fi = float(i);
		float d = sqrt((fi + 0.5) / 24.0) * r;
		float a = a0 + fi * 2.39996;
		float w = 1.0 - (fi / 24.0) * 0.5;
		acc += texture2D(tScene, uv + vec2(cos(a), sin(a)) * d * ar).rgb * w;
		wsum += w;
	}
	return acc / wsum;
}

void main() {
	vec2 uv = vUv;
	float m = texture2D(tMask, uv).r;

	// condensation: fine beads that bend the light a little
	vec2 cell = uv * uRes / 9.0;
	float bead = smoothstep(0.82, 0.98, noise(cell * 1.7)) ;
	vec2 bend = (vec2(noise(cell * 0.6), noise(cell * 0.6 + 7.3)) - 0.5) * 0.012;

	vec3 clear = texture2D(tScene, uv + bend * 0.15 * (1.0 - m)).rgb;
	vec3 fog = frosted(uv + bend) * 1.05;
	// the fog is a pale veil, thicker in some places than others, like breath on a cold window
	float thick = 0.07 + 0.12 * noise(uv * vec2(uRes.x / uRes.y, 1.0) * 2.5 + uTime * 0.02);
	fog = mix(fog, vec3(0.62, 0.63, 0.65), thick) + bead * 0.07;

	// a bright wet rim where the wipe meets the fog
	float rim = smoothstep(0.15, 0.45, m) * (1.0 - smoothstep(0.45, 0.85, m));
	vec3 col = mix(fog, clear, smoothstep(0.25, 0.75, m)) + rim * 0.06;

	// film grain
	col += (hash(uv * uRes + fract(uTime) * 91.0) - 0.5) * 0.04;
	gl_FragColor = vec4(col, 1.0);
	#include <colorspace_fragment>
}
`;

/** The wipe mask: a small 2D canvas the pointer paints into and the fog slowly reclaims. */
function useWipeMask() {
	return useMemo(() => {
		const canvas = document.createElement("canvas");
		canvas.width = 320;
		canvas.height = 200;
		const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
		ctx.fillStyle = "#000";
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		const tex = new THREE.CanvasTexture(canvas);
		tex.minFilter = THREE.LinearFilter;
		type Drop = { x: number; y: number; v: number; life: number };
		const drops: Drop[] = [];
		let last: { x: number; y: number } | null = null;

		const brush = (x: number, y: number, r: number) => {
			const g = ctx.createRadialGradient(x, y, 0, x, y, r);
			g.addColorStop(0, "rgba(255,255,255,0.9)");
			g.addColorStop(0.6, "rgba(255,255,255,0.5)");
			g.addColorStop(1, "rgba(255,255,255,0)");
			ctx.fillStyle = g;
			ctx.beginPath();
			ctx.arc(x, y, r, 0, Math.PI * 2);
			ctx.fill();
		};

		return {
			tex,
			/** u, v in 0..1 with v up, like the shader. */
			wipe(u: number, v: number, radius = 16) {
				const x = u * canvas.width;
				const y = (1 - v) * canvas.height;
				const from = last ?? { x, y };
				const dist = Math.hypot(x - from.x, y - from.y);
				const steps = Math.max(1, Math.ceil(dist / 3));
				for (let i = 1; i <= steps; i++) brush(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps, radius);
				last = { x, y };
				if (Math.random() < 0.08 && drops.length < 40) drops.push({ x: x + (Math.random() - 0.5) * radius, y, v: 0.15 + Math.random() * 0.35, life: 60 + Math.random() * 140 });
			},
			lift() {
				last = null;
			},
			tick() {
				// fog grows back
				ctx.globalCompositeOperation = "source-over";
				ctx.fillStyle = "rgba(0,0,0,0.012)";
				ctx.fillRect(0, 0, canvas.width, canvas.height);
				// water runs down from the wiped patches, leaving a clear trail
				for (let i = drops.length - 1; i >= 0; i--) {
					const d = drops[i];
					d.y += d.v;
					d.x += (Math.random() - 0.5) * 0.4;
					d.life -= 1;
					ctx.fillStyle = "rgba(255,255,255,0.7)";
					ctx.fillRect(d.x, d.y, 1.6, 1.6);
					if (d.life <= 0 || d.y > canvas.height) drops.splice(i, 1);
				}
				tex.needsUpdate = true;
			},
		};
	}, []);
}

function Stage({ reduced }: { reduced: boolean }) {
	const { size, gl } = useThree();
	const fbo = useFBO(size.width, size.height, { samples: 2 });
	const [room] = useState(() => {
		const s = new THREE.Scene();
		s.background = new THREE.Color("#0e0d0c");
		return s;
	});
	const cam = useMemo(() => new THREE.PerspectiveCamera(30, 1, 0.1, 100), []);
	const totem = useRef<THREE.Group>(null);
	const mask = useWipeMask();
	const pointer = useRef({ u: 0.5, v: 0.5, inside: false });
	const intro = useRef(0);

	const uniforms = useMemo(
		() => ({
			tScene: { value: fbo.texture },
			tMask: { value: mask.tex },
			uRes: { value: new THREE.Vector2(1, 1) },
			uTime: { value: 0 },
		}),
		[fbo, mask],
	);

	useEffect(() => {
		// listen on the whole hero, so the words over the glass do not block the wipe
		const el = (gl.domElement.closest("section") as HTMLElement | null) ?? gl.domElement;
		let lastT = 0;
		let lastX = 0;
		let lastY = 0;
		const move = (e: PointerEvent) => {
			// the sound follows the hand: one stroke of the hand, one stroke of sound
			if (lastT) glassSound?.move(e.clientX - lastX, e.clientY - lastY, e.timeStamp - lastT, e.timeStamp);
			lastT = e.timeStamp;
			lastX = e.clientX;
			lastY = e.clientY;
			const r = el.getBoundingClientRect();
			pointer.current = { u: (e.clientX - r.left) / r.width, v: 1 - (e.clientY - r.top) / r.height, inside: true };
			mask.wipe(pointer.current.u, pointer.current.v, e.pointerType === "touch" ? 22 : 16);
		};
		const leave = () => {
			mask.lift();
			lastT = 0;
		};
		// browsers only allow sound after a click: the first press on the glass turns it on
		const press = (e: PointerEvent) => {
			if ((e.target as HTMLElement).closest("a, button")) return;
			if (glassSound && !glassSound.on) glassSound.enable();
		};
		el.addEventListener("pointermove", move);
		el.addEventListener("pointerleave", leave);
		el.addEventListener("pointerdown", press);
		return () => {
			el.removeEventListener("pointermove", move);
			el.removeEventListener("pointerleave", leave);
			el.removeEventListener("pointerdown", press);
		};
	}, [gl, mask]);

	useFrame((state, dt) => {
		const t = state.clock.elapsedTime;
		// on arrival, an unseen hand wipes a stroke across the totem's face so the trick is obvious
		if (intro.current < 1) {
			intro.current = Math.min(1, intro.current + dt / (reduced ? 0.01 : 2.2));
			const p = intro.current;
			const narrow = size.width < 900;
			const cx = narrow ? 0.5 : 0.64;
			// three strokes down the face, the way a hand clears a window
			const row = Math.min(2, Math.floor(p * 3));
			const q = p * 3 - row;
			const dirX = row % 2 === 0 ? q : 1 - q;
			mask.wipe(cx - 0.08 + dirX * 0.16, 0.68 - row * 0.14 - q * 0.02, 22);
			if (p >= 1) mask.lift();
		}
		mask.tick();

		cam.aspect = size.width / size.height;
		cam.position.set(size.width < 900 ? 2.6 : 0, 0.3, 16);
		cam.updateProjectionMatrix();
		if (totem.current) {
			const { x, y } = state.pointer;
			totem.current.rotation.y += (-0.35 + x * 0.35 + Math.sin(t * 0.3) * 0.08 - totem.current.rotation.y) * 0.06;
			totem.current.rotation.x += (-y * 0.08 - totem.current.rotation.x) * 0.06;
		}

		uniforms.uRes.value.set(size.width, size.height);
		uniforms.uTime.value = t;
		state.gl.setRenderTarget(fbo);
		state.gl.render(room, cam);
		state.gl.setRenderTarget(null);
		state.gl.render(state.scene, state.camera);
	}, 1);

	return (
		<>
			{createPortal(
				<>
					<ambientLight intensity={0.5} />
					<hemisphereLight args={["#fff4e6", "#2a1a12", 0.8]} />
					<spotLight position={[5, 9, 9]} angle={0.5} penumbra={0.8} intensity={420} color="#fff1e0" />
					<pointLight position={[-4, -1, -3]} intensity={90} color="#ff4a1c" />
					<group ref={totem} position={[2.3, 0.1, 0]}>
						<VoxelShape name="totem" scale={0.3} />
					</group>
					{/* warm light behind, so the fog has colour to blur */}
					<mesh position={[3, 1.5, -9]}>
						<circleGeometry args={[6, 64]} />
						<meshBasicMaterial color="#7a3018" />
					</mesh>
					<mesh position={[-6, -3, -12]}>
						<circleGeometry args={[5, 64]} />
						<meshBasicMaterial color="#2c2f33" />
					</mesh>
				</>,
				room,
			)}
			<mesh frustumCulled={false}>
				<planeGeometry args={[2, 2]} />
				<shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} depthTest={false} depthWrite={false} />
			</mesh>
		</>
	);
}

export default function FrostGlass() {
	const [reduced, setReduced] = useState(false);
	const [visible, setVisible] = useState(true);
	const box = useRef<HTMLDivElement>(null);
	useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
	// stop drawing the glass once the hero has scrolled away
	useEffect(() => {
		const el = box.current;
		if (!el) return;
		const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return (
		<div ref={box} style={{ position: "absolute", inset: 0 }}>
			<Canvas dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: "high-performance" }} frameloop={visible ? "always" : "never"}>
				<Stage reduced={reduced} />
			</Canvas>
		</div>
	);
}
