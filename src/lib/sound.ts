let audio: AudioContext | undefined;

/** Call from a tap or click: browsers only allow sound after one. */
export function wake() {
  audio ??= new AudioContext();
  void audio.resume();
}

/** One short clack, like a flap dropping. Played quickly in a row it sounds like a departures board. */
export function clack() {
  if (audio?.state !== 'running') return;
  const length = Math.floor(audio.sampleRate * 0.018);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  const source = new AudioBufferSourceNode(audio, { buffer });
  const tone = new BiquadFilterNode(audio, { type: 'bandpass', frequency: 1700 + Math.random() * 900, Q: 1.2 });
  source.connect(tone).connect(new GainNode(audio, { gain: 0.12 + Math.random() * 0.08 })).connect(audio.destination);
  source.start();
}
