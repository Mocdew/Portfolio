import { prefersReducedMotion } from './motion';

// The moving colour behind a project: soft folds of light, drawn very small and blurred up in CSS
// (components/Ink.module.css). Each project keeps its own colours everywhere it appears.

type Colour = [number, number, number];
type Ink = { shape: number[]; top: Colour[]; low: Colour[] };

const colours = (hex: string) =>
	hex
		.split(' ')
		.map((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as unknown as Colour);

/**
 * `shape` is the direction of the folds (radians), how many there are (0 is a plain sweep), how
 * sharp they are, how fast they drift, three phases so no two move alike, and how much of the
 * fourth colour washes over. Then four colours for the top, and four deeper ones for the bottom,
 * where the words sit.
 */
const ink = (shape: number[], top: string, low: string): Ink => ({
	shape,
	top: colours(top),
	low: colours(low)
});

const inks: Record<string, Ink> = {
	'can-i-borrow': ink(
		[2.3, 0.62, 0.16, 0.018, 4.2, 2.1, 3.7, 0.25],
		'6f9fd6 f2f7fd 2bb0f6 1f97d6',
		'2a70b4 5a82ae 1b78b6 2468ae'
	),
	recoup: ink(
		[0.25, 0.7, 0.12, -0.016, 5.6, 0.7, 3.9, 0.1],
		'0b0c0d f0f3f5 35b2f7 1c2227',
		'0b0c0d 557488 1a7cbc 14181b'
	),
	sentinel: ink(
		[0.5, 0.74, 0.2, 0.016, 5.6, 3.4, 3.5, 0.25],
		'd9d0c4 7b3f31 c07a5c cdb8a8',
		'a2654f 6f382b ac5f43 9b5d4a'
	),
	paytrace: ink(
		[1.85, 0.66, 0.14, 0.02, 2.8, 1.3, 3.4, 0.3],
		'd8ebdf 17685a 2fc096 92d0ae',
		'3f8470 135346 1b886b 2d7d6b'
	),
	'naira-volatility': ink(
		[0.9, 0, 0.3, 0.014, 4.2, 5.1, 3.2, 0.35],
		'6d2fd0 dd4f9a a131b5 7c3aed',
		'8a2fc0 cf2a70 b334ab 7a2fd0'
	),
	lendtrial: ink(
		[1.25, 0, 0.3, 0.015, 3.5, 2.2, 3.8, 0.15],
		'149a45 8cc63f 46a92b 138a3e',
		'11803d 3f8a14 268a2c 0f7038'
	),
	'dsn-hackathon': ink(
		[2.1, 0, 0.3, -0.015, 1.4, 0.2, 3.5, 0.4],
		'f97316 fb7185 ff9a4d f4604f',
		'bd4a0a c8385c c8502a bd4226'
	),
	credipulse: ink(
		[0.7, 0, 0.3, 0.014, 4.9, 4.6, 4.0, 0.4],
		'f04848 a01a3f f4655c c92c40',
		'c02c34 82112f bd3c3e a01a34'
	),
	clipsmith: ink(
		[1.55, 0, 0.3, -0.016, 2.8, 3.9, 3.7, 0.4],
		'2563eb 0cc0dc 3b9cf0 1d7fdc',
		'2460e0 067f97 1f74cc 1868bd'
	)
};

/** A project that has no colours yet borrows the first ones. */
const inkFor = (slug: string) => inks[slug] ?? inks['can-i-borrow'];

export const WIDTH = 44;
export const HEIGHT = 54;
/** White words need 4.5:1, so nothing behind them may be brighter than this. */
const CAP = 0.158;

const smooth = (x: number) => {
	const t = Math.min(1, Math.max(0, x));
	return t * t * (3 - 2 * t);
};
const LINEAR = Float32Array.from({ length: 256 }, (_, i) => (i / 255) ** 2.2);
const LUMINANCE = [0.2126, 0.7152, 0.0722];

/** One buffer for every canvas: each frame is copied out of it straight away. */
let frame: ImageData | undefined;

/** Draws one frame. `t` is in seconds. */
function draw(canvas: HTMLCanvasElement, { shape, top, low }: Ink, t: number) {
	const context = canvas.getContext('2d');
	if (!context) return;
	const image = (frame ??= context.createImageData(WIDTH, HEIGHT));
	const px = image.data;
	const [angle, folds, edge, drift, p1, p2, p3, wash] = shape;
	const cos = Math.cos(angle);
	const sin = Math.sin(angle);
	const middle = edge + (1 - edge) * 0.42;

	for (let row = 0, i = 0; row < HEIGHT; row++) {
		for (let col = 0; col < WIDTH; col++, i += 4) {
			const x = col / WIDTH - 0.5;
			const y = row / WIDTH - 0.6;
			const a = x * cos + y * sin;
			const b = y * cos - x * sin;
			const sway =
				0.24 * Math.sin(b * 3.1 + t * 0.21 + p1) +
				0.13 * Math.sin(a * 4.3 - t * 0.17 + p2) +
				0.05 * Math.sin((a + b) * 7.1 + t * 0.29 + p3);
			const place = a * (folds || 0.8) + sway + p1 * 0.37 + t * drift;
			const r = place - Math.floor(place);
			const washed = wash * smooth(0.5 + 0.8 * Math.sin(b * 2.6 + p2 + t * 0.13));
			// Behind the words the colours deepen; the edge of that is a slow, soft hill.
			const hill = 0.55 - 0.27 * (0.5 + 0.5 * Math.sin(x * 4.4 + p3 + t * 0.13));
			const blur = 0.2 + 0.16 * (0.5 + 0.5 * Math.sin(x * 2.7 + p2 - t * 0.09));
			const calm = smooth(1 - (hill - row / HEIGHT) / blur);
			const cap = CAP ** calm;

			// Which two of the first three colours meet here, and how far between them.
			let from = 0;
			let to = 1;
			let mix = r / edge;
			let light = 0;
			if (!folds) {
				mix = 0.5 + (x * 0.643 + y * 0.766) / 1.3 + sway * 0.5;
				light = 0.6 * (r < edge ? smooth(r / edge) : 1 - smooth((r - edge) / (1 - edge)));
			} else if (r >= middle) {
				from = 2;
				to = 0;
				mix = (r - middle) / (1 - middle);
			} else if (r >= edge) {
				from = 1;
				to = 2;
				mix = (r - edge) / (middle - edge);
			}
			mix = smooth(mix);
			const rest = (1 - washed) * (1 - light);
			const weight = [0, 0, 0, washed];
			weight[from] += rest * (1 - mix);
			weight[to] += rest * mix;
			weight[2] += (1 - washed) * light;

			let brightness = 0;
			for (let channel = 0; channel < 3; channel++) {
				let value = 0;
				for (let c = 0; c < 4; c++)
					value += weight[c] * (top[c][channel] + (low[c][channel] - top[c][channel]) * calm);
				px[i + channel] = value;
				brightness += LINEAR[value | 0] * LUMINANCE[channel];
			}
			if (brightness > cap) {
				const dim = (cap / brightness) ** 0.4545;
				px[i] *= dim;
				px[i + 1] *= dim;
				px[i + 2] *= dim;
			}
			px[i + 3] = 255;
		}
	}
	context.putImageData(image, 0, 0);
}

/** Every canvas now on screen. One timer repaints them all, and stops when there are none. */
const onScreen = new Map<HTMLCanvasElement, Ink>();
let timer: ReturnType<typeof setInterval> | undefined;
const seconds = () => (prefersReducedMotion() ? 0 : performance.now() / 1000);

function keepTime() {
	if (onScreen.size && !timer) {
		timer = setInterval(() => {
			if (document.hidden || prefersReducedMotion()) return;
			const now = seconds();
			onScreen.forEach((ink, canvas) => draw(canvas, ink, now));
		}, 60);
	} else if (!onScreen.size) {
		clearInterval(timer);
		timer = undefined;
	}
}

/** Paints a canvas in a project's colours and keeps it moving while it can be seen. */
export function startInk(canvas: HTMLCanvasElement, slug: string) {
	const ink = inkFor(slug);
	shareGrain();
	draw(canvas, ink, seconds());
	const observer = new IntersectionObserver((entries) => {
		if (entries[entries.length - 1].isIntersecting) onScreen.set(canvas, ink);
		else onScreen.delete(canvas);
		keepTime();
	});
	observer.observe(canvas);
	return () => {
		observer.disconnect();
		onScreen.delete(canvas);
		keepTime();
	};
}

let grained = false;

/** The fine grain over the colours: drawn once, then shared with the stylesheet as `--grain`. */
function shareGrain() {
	if (grained) return;
	grained = true;
	const canvas = document.createElement('canvas');
	canvas.width = 480;
	canvas.height = 592;
	const context = canvas.getContext('2d');
	if (!context) return;
	const image = context.createImageData(canvas.width, canvas.height);
	let seed = 7;
	for (let i = 0; i < image.data.length; i += 4) {
		seed = (seed * 16807) % 2147483647;
		image.data.fill(seed & 64 ? 255 : 0, i, i + 3);
		image.data[i + 3] = (seed >> 9) % 14;
	}
	context.putImageData(image, 0, 0);
	canvas.toBlob((blob) => {
		if (!blob) return;
		document.documentElement.style.setProperty('--grain', `url(${URL.createObjectURL(blob)})`);
	});
}

/** A still gradient in the same colours, for the moment before the canvas is painted. */
export function stillInk(slug: string) {
	const { top, low } = inkFor(slug);
	// The same brightness limit as the moving version, since white words sit on this too.
	const deep = (c: Colour) => {
		const light = c.reduce((sum, v, i) => sum + LINEAR[v] * LUMINANCE[i], 0);
		const dim = light > CAP ? (CAP / light) ** 0.4545 : 1;
		return `rgb(${c.map((v) => Math.floor(v * dim)).join(' ')})`;
	};
	return `linear-gradient(160deg, rgb(${top[2].join(' ')}), ${deep(low[0])} 55%, ${deep(low[2])})`;
}
