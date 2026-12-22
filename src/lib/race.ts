import { clearSeat, holders } from './seat';

export type Stage = 'ready' | 'waiting' | 'checking' | 'booked' | 'refused' | 'failed';
export const RUNNERS = 8;

export const canRace = () => typeof Worker !== 'undefined' && 'locks' in navigator && 'indexedDB' in window;

/** Runs one race and returns the ids that ended up with a booking. */
export async function race(locked: boolean, onStage: (id: number, stage: Stage) => void, signal: AbortSignal): Promise<number[]> {
  await clearSeat();
  const workers = Array.from({ length: RUNNERS }, () => new Worker(new URL('./race.worker.ts', import.meta.url), { type: 'module' }));
  const stop = () => workers.forEach((w) => w.terminate());
  signal.addEventListener('abort', stop);
  const until = (w: Worker, done: (s: Stage) => boolean, tell?: (s: Stage) => void) =>
    new Promise<void>((resolve, reject) => {
      w.onerror = () => reject(new Error('A worker could not start'));
      signal.addEventListener('abort', () => reject(new DOMException('Stopped', 'AbortError')));
      w.onmessage = ({ data }: MessageEvent<Stage>) => {
        tell?.(data);
        if (data === 'failed') reject(new Error('A booking failed'));
        else if (done(data)) resolve();
      };
    });
  try {
    // Start only when all eight threads are up, so nobody gets a head start.
    await Promise.all(workers.map((w) => until(w, (s) => s === 'ready')));
    const finished = workers.map((w, i) => until(w, (s) => s === 'booked' || s === 'refused', (s) => onStage(i + 1, s)));
    workers.forEach((w, i) => w.postMessage({ id: i + 1, locked }));
    await Promise.all(finished);
    return (await holders()) as number[];
  } finally {
    signal.removeEventListener('abort', stop);
    stop();
  }
}
