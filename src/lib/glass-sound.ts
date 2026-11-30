// The sound of a hand wiping a fogged window.
//
// /sounds/glass-wipe.mp3 is a recording of someone cleaning a window: 35 separate wipe strokes,
// each 0.2 to 0.4 s, listed in STROKES below (measured from the file's loudness, in seconds).
// One stroke of your hand plays exactly one recorded stroke, and only one plays at a time:
// a new stroke starts when the hand starts moving, when it turns back the other way, or after a
// long sweep. Without the file it falls back to a soft rub made live from filtered noise.
// Browsers only allow audio after a click or key press, so `enable()` is called from one.

const SAMPLE_URL = "/sounds/glass-wipe.mp3";

const STROKES: [number, number][] = [
	[0.29, 0.72], [0.77, 1.14], [1.16, 1.39], [1.51, 1.82], [1.84, 2.09], [2.22, 2.49], [2.58, 2.79],
	[2.94, 3.19], [3.23, 3.56], [3.62, 3.84], [3.97, 4.3], [4.33, 4.61], [4.7, 4.89], [4.94, 5.21],
	[5.21, 5.49], [5.58, 5.81], [5.79, 6.0], [6.29, 6.61], [6.64, 6.9], [6.96, 7.27], [7.28, 7.59],
	[8.05, 8.31], [8.81, 9.08], [9.14, 9.38], [9.48, 9.72], [9.86, 10.14], [10.19, 10.49], [10.97, 11.18],
	[11.25, 11.45], [11.61, 11.83], [11.9, 12.14], [12.21, 12.58], [13.01, 13.22], [13.36, 13.55], [13.75, 14.04],
];

/** A stroke begins after the hand has been still this long (ms). */
const REST_MS = 110;
/** A long sweep earns a second stroke after this many pixels. */
const SWEEP_PX = 700;
/** Movement smaller than this (px per event) is a tremble, not a stroke. */
const MIN_MOVE = 1.5;

type Listener = (on: boolean) => void;

class GlassSound {
	private ctx: AudioContext | null = null;
	private master: GainNode | null = null;
	private sample: AudioBuffer | null = null;
	private listeners = new Set<Listener>();

	// the stroke playing now, if any
	private voice: { src: AudioBufferSourceNode; gain: GainNode; ends: number } | null = null;
	private lastStroke = -1;

	// the hand
	private lastMoveAt = 0;
	private dir: { x: number; y: number } | null = null;
	private travelled = 0;
	// typical time between pointer events on this machine: ~16 ms with a GPU, far more on a slow one
	private interval = 16;

	// fallback rub
	private rubGain: GainNode | null = null;
	private rubFilter: BiquadFilterNode | null = null;

	on = false;

	enable() {
		if (!this.ctx) {
			const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
			if (!Ctx) return;
			const ctx = new Ctx();
			const master = ctx.createGain();
			master.gain.value = 0.7;
			master.connect(ctx.destination);
			this.ctx = ctx;
			this.master = master;

			fetch(SAMPLE_URL)
				.then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
				.then((b) => ctx.decodeAudioData(b))
				.then((buf) => {
					this.sample = buf;
				})
				.catch(() => this.buildRub());
		}
		void this.ctx.resume();
		this.set(true);
	}

	disable() {
		this.set(false);
		this.stopVoice(0.04);
	}

	toggle() {
		if (this.on) this.disable();
		else this.enable();
	}

	subscribe(l: Listener) {
		this.listeners.add(l);
		return () => {
			this.listeners.delete(l);
		};
	}

	private set(on: boolean) {
		this.on = on;
		for (const l of this.listeners) l(on);
	}

	/**
	 * Call on every pointer move over the glass with the movement since the last event.
	 * Decides whether this move begins a new stroke of the hand.
	 */
	move(dx: number, dy: number, dtMs: number, nowMs: number) {
		const dist = Math.hypot(dx, dy);
		if (dist < MIN_MOVE) return;
		const speed = dist / Math.max(1, dtMs); // px per ms
		const ux = dx / dist;
		const uy = dy / dist;

		const gap = nowMs - this.lastMoveAt;
		if (gap > 0 && gap < 1000) this.interval = this.interval * 0.8 + gap * 0.2;
		// a pause only counts when it is clearly longer than the usual gap between events
		const rest = Math.max(REST_MS, this.interval * 2.5);

		let start = false;
		if (!this.dir || gap > rest) {
			// the hand starts moving
			start = true;
		} else if (ux * this.dir.x + uy * this.dir.y < -0.35 && this.travelled > 30) {
			// the hand turns back: the next pass of a back-and-forth wipe
			start = true;
		} else if (this.travelled > SWEEP_PX && !this.playing()) {
			// one long sweep: keep it sounding
			start = true;
		}

		this.lastMoveAt = nowMs;
		if (start) {
			this.dir = { x: ux, y: uy };
			this.travelled = 0;
			if (this.on) this.stroke(speed);
		} else if (this.dir) {
			// follow the hand's direction slowly so curves don't count as turns
			this.dir = { x: this.dir.x * 0.85 + ux * 0.15, y: this.dir.y * 0.85 + uy * 0.15 };
			const l = Math.hypot(this.dir.x, this.dir.y) || 1;
			this.dir.x /= l;
			this.dir.y /= l;
		}
		this.travelled += dist;
		if (this.on && !this.sample) this.rub(speed);
	}

	private playing() {
		return !!this.voice && !!this.ctx && this.ctx.currentTime < this.voice.ends;
	}

	/** Play one recorded stroke. Anything still sounding fades out first, so strokes never pile up. */
	private stroke(speed: number) {
		const ctx = this.ctx;
		const buf = this.sample;
		if (!ctx || !buf || !this.master) return;
		this.stopVoice(0.025);

		let i = Math.floor(Math.random() * STROKES.length);
		if (i === this.lastStroke) i = (i + 1) % STROKES.length;
		this.lastStroke = i;
		const [a, b] = STROKES[i];
		const rate = 0.96 + Math.min(speed, 3) * 0.025;
		const len = (b - a) / rate;

		const now = ctx.currentTime;
		const src = ctx.createBufferSource();
		src.buffer = buf;
		src.playbackRate.value = rate;
		const gain = ctx.createGain();
		const peak = Math.min(1, 0.45 + speed * 0.35);
		gain.gain.setValueAtTime(0, now);
		gain.gain.linearRampToValueAtTime(peak, now + 0.012);
		gain.gain.setValueAtTime(peak, now + Math.max(0.02, len - 0.05));
		gain.gain.linearRampToValueAtTime(0, now + len);
		src.connect(gain).connect(this.master);
		src.start(now, a, b - a);
		this.voice = { src, gain, ends: now + len };
	}

	private stopVoice(fade: number) {
		const ctx = this.ctx;
		const v = this.voice;
		if (!ctx || !v) return;
		const now = ctx.currentTime;
		if (now < v.ends) {
			v.gain.gain.cancelScheduledValues(now);
			v.gain.gain.setValueAtTime(v.gain.gain.value, now);
			v.gain.gain.linearRampToValueAtTime(0, now + fade);
			v.src.stop(now + fade + 0.01);
		}
		this.voice = null;
	}

	/* ── fallback: a soft rub made live, used only if the recording can't load ── */
	private buildRub() {
		const ctx = this.ctx;
		if (!ctx || !this.master || this.rubGain) return;
		const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
		const data = buf.getChannelData(0);
		let last = 0;
		for (let i = 0; i < data.length; i++) {
			last = (last + (Math.random() * 2 - 1) * 0.12) * 0.985;
			data[i] = last * 3;
		}
		const src = ctx.createBufferSource();
		src.buffer = buf;
		src.loop = true;
		const filter = ctx.createBiquadFilter();
		filter.type = "bandpass";
		filter.frequency.value = 1400;
		filter.Q.value = 0.9;
		const gain = ctx.createGain();
		gain.gain.value = 0;
		src.connect(filter).connect(gain).connect(this.master);
		src.start();
		this.rubGain = gain;
		this.rubFilter = filter;
	}

	private rub(speed: number) {
		const ctx = this.ctx;
		if (!ctx || !this.rubGain || !this.rubFilter) return;
		const now = ctx.currentTime;
		const s = Math.min(speed, 3);
		this.rubGain.gain.cancelScheduledValues(now);
		this.rubGain.gain.setTargetAtTime(Math.min(0.32, s * 0.12), now, 0.03);
		this.rubGain.gain.setTargetAtTime(0, now + 0.08, 0.12);
		this.rubFilter.frequency.setTargetAtTime(900 + s * 900, now, 0.05);
	}
}

export const glassSound = typeof window === "undefined" ? (null as unknown as GlassSound) : new GlassSound();
