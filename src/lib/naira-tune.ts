import { rates } from './data/naira';

// The naira against the dollar, played as a tune: one note a year, falling as the naira falls, and
// a thud for each month it lost a fifth of its value or more.

export const SECONDS = 11;
export const LAST_MONTH = rates.length - 1;

const fall = Math.log(rates[LAST_MONTH] / rates[0]);

/** A month's note, from high (1960) to low (now), held to a minor pentatonic scale. */
function pitch(month: number) {
	const note = Math.round(88 - (38 * Math.log(rates[month] / rates[0])) / fall);
	const step = (note + 3) % 12;
	const inScale = [0, 0, 0, 3, 3, 5, 5, 7, 7, 7, 10, 10][step];
	return 440 * 2 ** ((note - step + inScale - 69) / 12);
}

/** Starts the tune and returns a function that silences it. Call it from a click, or browsers keep
 * it quiet. */
export function playNaira() {
	const audio = new AudioContext();
	const out = audio.createGain();
	out.gain.value = 0.5;
	out.connect(audio.destination);
	const start = audio.currentTime + 0.06;

	function tone(type: OscillatorType, from: number, at: number, loud: number, length: number) {
		const voice = audio.createOscillator();
		const volume = audio.createGain();
		voice.type = type;
		voice.frequency.setValueAtTime(from, at);
		volume.gain.setValueAtTime(0, at);
		volume.gain.linearRampToValueAtTime(loud, at + 0.005);
		volume.gain.exponentialRampToValueAtTime(0.0008, at + length);
		voice.connect(volume).connect(out);
		voice.start(at);
		voice.stop(at + length + 0.02);
		return voice;
	}

	rates.forEach((rate, month) => {
		const at = start + (month / LAST_MONTH) * SECONDS;
		const crash = month > 0 && rate > rates[month - 1] * 1.25;
		if (month % 12 === 0 || crash) {
			const note = pitch(month);
			tone('triangle', note, at, crash ? 0.5 : 0.32, crash ? 1.1 : 0.42);
			tone('sine', note * 2, at, 0.07, 0.16);
		}
		if (crash)
			tone('sine', 190, at, 0.75, 0.55).frequency.exponentialRampToValueAtTime(42, at + 0.55);
	});

	return () => {
		out.gain.setTargetAtTime(0, audio.currentTime, 0.03);
		setTimeout(() => audio.close(), 250);
	};
}
