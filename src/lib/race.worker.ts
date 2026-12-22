import { book, holders } from './seat';

// Each worker is one customer, running on its own thread:
// look at the seat, take a moment to decide, then book it if it looked free.
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function tryToBook(id: number) {
  postMessage('checking');
  const free = (await holders()).length === 0;
  await wait(free ? 700 : 160);
  if (free) await book(id);
  postMessage(free ? 'booked' : 'refused');
}

onmessage = async ({ data }: MessageEvent<{ id: number; locked: boolean }>) => {
  try {
    postMessage('waiting');
    if (data.locked) await navigator.locks.request('seat-1A', () => tryToBook(data.id));
    else await tryToBook(data.id);
  } catch {
    postMessage('failed');
  }
};
postMessage('ready');
