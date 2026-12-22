export const GUEST_MAX = 20; // letters in one row of the board

/** Turns what a visitor typed into something the board can show: capitals, digits and a few marks. */
export function boardName(typed: string): string {
  return typed.normalize('NFKD').toUpperCase().replace(/[^A-Z0-9 &.,'-]/g, '').replace(/\s+/g, ' ').trim().slice(0, GUEST_MAX).trim();
}

/** "EMIRATES NBD" reads better as "Emirates NBD" outside the board, so keep the visitor's own spelling there. */
export const plainName = (typed: string) => typed.replace(/\s+/g, ' ').trim().slice(0, 40);
