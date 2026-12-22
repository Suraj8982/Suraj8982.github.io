// The seat lives in IndexedDB, the browser's own database, shared by the page and its workers.
const open = () => new Promise<IDBDatabase>((resolve, reject) => {
  const r = indexedDB.open('control-tower', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('seats');
  r.onsuccess = () => resolve(r.result);
  r.onerror = () => reject(r.error);
});

async function use<T>(mode: IDBTransactionMode, work: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction('seats', mode);
      const r = work(tx.objectStore('seats'));
      tx.oncomplete = () => resolve(r.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export const clearSeat = () => use('readwrite', (s) => s.clear());
/** Everyone who holds a booking for the seat. A correct system never returns more than one. */
export const holders = () => use('readonly', (s) => s.getAllKeys());
export const book = (id: number) => use('readwrite', (s) => s.put(true, id));
