"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { useAudience } from "@/lib/audience";
import { OFFERS } from "@/lib/content";
import { track } from "@/lib/funnel";
import type { FormationName } from "./three/formations";
import { VoxelShape } from "./three/VoxelShape";

const SHAPES: { shape: FormationName; file: string; spin?: boolean; scale: number }[] = [
	{ shape: "gear", file: "gear.vox", spin: true, scale: 0.2 },
	{ shape: "browser", file: "browser.vox", scale: 0.17 },
	{ shape: "bird", file: "thunderbird.vox", scale: 0.2 },
];

/** A small live object. Mounts its WebGL only near the screen and stops rendering when it leaves. */
function ObjectFrame({ i, burst }: { i: number; burst: React.RefObject<number> }) {
	const box = useRef<HTMLDivElement>(null);
	const [near, setNear] = useState(false);
	const [live, setLive] = useState(false);
	useEffect(() => {
		const el = box.current;
		if (!el) return;
		const io = new IntersectionObserver(([e]) => {
			setLive(e.isIntersecting);
			if (e.isIntersecting) setNear(true);
		}, { rootMargin: "200px" });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	const s = SHAPES[i];
	return (
		<div className="block-gl" ref={box}>
			{near && (
				<Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 9], fov: 30 }} frameloop={live ? "always" : "never"} gl={{ alpha: true }}>
					<ambientLight intensity={0.35} />
					<directionalLight position={[3, 5, 6]} intensity={2.4} color="#fff1e0" />
					<pointLight position={[-3, -2, 2]} intensity={14} color="#ff4a1c" />
					<group rotation={[0.25, -0.45, 0]}>
						<VoxelShape name={s.shape} spin={s.spin} scale={s.scale} burst={burst} />
					</group>
				</Canvas>
			)}
		</div>
	);
}

function Block({ i }: { i: number }) {
	const o = OFFERS[i];
	const burst = useRef(0);
	const { audience } = useAudience();
	const card = useRef<HTMLElement>(null);
	// counts as read once most of the card has been on screen, so phones (no hover) are measured too
	useEffect(() => {
		const el = card.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) track("offer_view", o.id, { once: true });
			},
			{ threshold: 0.6 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, [o.id]);
	return (
		<article
			ref={card}
			id={`offer-${o.id}`}
			className="block"
			data-picked={audience === o.id}
			onPointerEnter={() => {
				burst.current = 1;
				track("offer_view", o.id, { once: true });
			}}
			onPointerLeave={() => {
				burst.current = 0;
			}}
			onFocus={() => track("offer_view", o.id, { once: true })}
		>
			<p className="mono label-sm block-meta">
				<span>0{i + 1}</span>
				<span>{SHAPES[i].file}</span>
			</p>
			<ObjectFrame i={i} burst={burst} />
			<h3 className="serif block-name">{o.name}</h3>
			<p className="block-line">{o.line}</p>
			<ul className="block-build">
				{o.build.map((b) => (
					<li key={b}>{b}</li>
				))}
			</ul>
			<p className="mono label-sm block-measure">We measure · {o.measure}</p>
		</article>
	);
}

export function Blocks() {
	return (
		<section className="section blocks dark" id="blocks" aria-labelledby="blocks-title">
			<p className="label mono">
				<span>04 / 07 · What we build</span>
				<span>Hover a block</span>
			</p>
			<h2 id="blocks-title" className="serif h2" data-split>
				Built in three blocks.
			</h2>
			<div className="blocks-row">
				{OFFERS.map((o, i) => (
					<Block key={o.id} i={i} />
				))}
			</div>
		</section>
	);
}
