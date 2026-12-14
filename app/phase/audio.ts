const rate = 44100;
const tau = Math.PI * 2;

function drum(voice: number) {
  const wave = new Float32Array(
    Math.round(rate * [0.37, 0.19, 0.065, 0.25][voice]),
  );
  let last = 0;
  for (let i = 0; i < wave.length; i++) {
    const t = i / rate;
    const noise = Math.random() * 2 - 1;
    if (voice === 0)
      wave[i] =
        0.68 *
        Math.sin(tau * (48 * t + 2.45 * (1 - Math.exp(-t * 53)))) *
        Math.exp(-t * 16);
    if (voice === 1)
      wave[i] =
        (0.28 * noise + 0.21 * Math.sin(tau * t * 186)) * Math.exp(-t * 29);
    if (voice === 2) wave[i] = 0.12 * (noise - last) * Math.exp(-t * 90);
    if (voice === 3)
      wave[i] =
        0.25 *
        Math.sin(tau * t * 523) *
        Math.sin(tau * t * 132) *
        Math.exp(-t * 21);
    last = noise;
  }
  return wave;
}
const samples = [0, 1, 2, 3].map(drum);

export function engine() {
  const ctx = new AudioContext();
  const buffers = samples.map((wave) => {
    const buffer = ctx.createBuffer(1, wave.length, rate);
    buffer.getChannelData(0).set(wave);
    return buffer;
  });
  return {
    ctx,
    hit(row: number, at: number) {
      const source = ctx.createBufferSource();
      source.buffer = buffers[row];
      source.connect(ctx.destination);
      source.start(at);
    },
  };
}

// Wrap tails across the bar line so exported loops repeat without a gap.
export function exportBeat(rows: boolean[][], bpm: number) {
  const length = Math.round((240 * rate) / bpm);
  const pcm = new Float32Array(length);
  rows.forEach((row, v) =>
    row.forEach((on, i) => {
      if (!on) return;
      const start = Math.round((i * length) / 16);
      samples[v].forEach((sample, j) => {
        pcm[(start + j) % length] += sample;
      });
    }),
  );
  const file = new ArrayBuffer(44 + length * 2);
  const view = new DataView(file);
  function text(offset: number, str: string) {
    for (let i = 0; i < str.length; i++)
      view.setUint8(offset + i, str.charCodeAt(i));
  }
  text(0, "RIFF");
  view.setUint32(4, 36 + length * 2, true);
  text(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, length * 2, true);
  pcm.forEach((value, i) =>
    view.setInt16(44 + 2 * i, Math.max(-1, Math.min(value, 1)) * 32767, true),
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([file], { type: "audio/wav" }));
  link.download = "Phase16-" + bpm + ".wav";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
